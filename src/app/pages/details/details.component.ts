import { Component, inject, signal, ViewChild } from "@angular/core";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { filter, tap } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";
import { HousingService } from "../../shared/housing-location/housing.service";
import { HousingLocationInfo } from "../../shared/housing-location/housinglocation";
import { CommonModule } from "@angular/common";
import { Title } from "@angular/platform-browser";
import { ApplicationDialogComponent } from "./application-dialog/application-dialog.component";
import { RentalApplicationForm } from "src/app/shared/rental-application-form/rental-application-form.component";
import { SuccessDialog } from "./success-dialog/success-dialog.component";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrl: "./details.component.css",
  imports: [CommonModule, MatDialogModule, RentalApplicationForm],
})
export class Details {
  private readonly route = inject(ActivatedRoute);
  private readonly housingService = inject(HousingService);
  private readonly title = inject(Title);
  private readonly dialog = inject(MatDialog);

  housingLocation = signal<HousingLocationInfo | null>(null);

  @ViewChild(RentalApplicationForm) rentalForm?: RentalApplicationForm;

  constructor() {
    const id = Number(this.route.snapshot.params["id"]);

    this.housingService.getHousingLocationById(id).then((location) => {
      this.housingLocation.set(location ?? null);

      const pageTitle = location?.name
        ? `${location.name} - details`
        : "Details";

      this.title.setTitle(pageTitle);
    });
  }

  handleApplicationSubmit(data: {
    firstName: string;
    lastName: string;
    email: string;
  }) {
    this.dialog
      .open(ApplicationDialogComponent, { data })
      .afterClosed()
      .pipe(filter(Boolean))
      .subscribe(() => {
        this.housingService.submitApplication(
          data.firstName,
          data.lastName,
          data.email
        );

        const successRef = this.dialog.open(SuccessDialog, {
          data: { houseName: this.housingLocation()?.name ?? "" },
          autoFocus: false,
          restoreFocus: false,
        });

        successRef.afterOpened().subscribe(() => {
          this.rentalForm?.applicationForm.reset();
        });
      });
  }
}
