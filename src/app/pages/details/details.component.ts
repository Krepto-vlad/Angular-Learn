import { Component, inject, signal } from "@angular/core";
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { HousingService } from "../../shared/housing-location/housing.service";
import { HousingLocationInfo } from "../../shared/housing-location/housinglocation";
import { Button } from "../../shared/button/button.component";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Title } from "@angular/platform-browser";
import { ApplicationDialogComponent } from "./application-dialog/application-dialog.component";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrl: "./details.component.css",
  imports: [ReactiveFormsModule, CommonModule, Button, MatDialogModule],
})
export class Details {
  private readonly route = inject(ActivatedRoute);
  private readonly housingService = inject(HousingService);
  private readonly title = inject(Title);
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);

  housingLocation = signal<HousingLocationInfo | null>(null);

  applicationForm = this.fb.group({
    firstName: ["", [Validators.required, Validators.minLength(3)]],
    lastName: ["", [Validators.required, Validators.minLength(3)]],
    email: ["", [Validators.required, Validators.email]],
  });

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

  submitApplication() {
    if (this.applicationForm.invalid) return;

    const { firstName, lastName, email } = this.applicationForm.value;

    const dialogRef = this.dialog.open(ApplicationDialogComponent, {
      data: {
        firstName: firstName ?? "",
        lastName: lastName ?? "",
        email: email ?? "",
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.housingService.submitApplication(
          firstName ?? "",
          lastName ?? "",
          email ?? ""
        );
      }
    });
  }

  get firstNameCtrl() {
    return this.applicationForm.get("firstName");
  }
  get lastNameCtrl() {
    return this.applicationForm.get("lastName");
  }
  get emailCtrl() {
    return this.applicationForm.get("email");
  }
}
