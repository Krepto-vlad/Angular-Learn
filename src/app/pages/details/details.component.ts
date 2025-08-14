import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { HousingService } from "../../shared/housing-location/housing.service";
import { HousingLocationInfo } from "../../shared/housing-location/housinglocation";
import { Button } from "../../shared/button/button.component";
import { ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Title } from "@angular/platform-browser";

@Component({
  selector: "app-details",
  standalone: true,
  templateUrl: "./details.component.html",
  styleUrl: "./details.component.css",
  imports: [ReactiveFormsModule, CommonModule, Button],
})

export class Details {
  private route = inject(ActivatedRoute);
  private housingService = inject(HousingService);
  private title = inject(Title);

  homeName = signal<string>("");

  housingLocation = signal<HousingLocationInfo | null>(null);

  firstName = signal("");
  lastName = signal("");
  email = signal("");

  constructor() {
    const id = Number(this.route.snapshot.params["id"]);

    this.housingService.getHousingLocationById(id).then((location) => {
      this.housingLocation.set(location ?? null);

      if (location?.name) {
        this.title.setTitle(`${location.name} - details`);
        this.homeName.set(`${location.name}`);
      }
    });
  }

  submitApplication() {
    this.housingService.submitApplication(
      this.firstName() ?? "",
      this.lastName() ?? "",
      this.email() ?? ""
    );
  }
}
