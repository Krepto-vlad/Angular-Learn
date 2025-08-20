import { Component, computed, inject, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HousingLocation } from "../../shared/housing-location/housingLocation.component";
import { Filter } from "../../shared/filter/filter.component";
import { NoResults } from "src/app/shared/no-results/no-results.component";
import { HousingService } from "../../shared/housing-location/housing.service";
import { HousingLocationInfo } from "../../shared/housing-location/housinglocation";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrl: "./home.component.css",
  imports: [CommonModule, HousingLocation, Filter, NoResults],
})
export class HomeComponent {
  private housingService = inject(HousingService);

  housingLocationList = signal<HousingLocationInfo[]>([]);
  filterText = signal("");

  filteredLocationList = computed(() =>
    this.filterText().trim()
      ? this.housingLocationList().filter((location) =>
          location.city.toLowerCase().includes(this.filterText().toLowerCase())
        )
      : this.housingLocationList()
  );

  constructor() {
    this.housingService.getAllHousingLocations().then((data) => {
      this.housingLocationList.set(data);
    });
  }

  onFilterChanged(text: string) {
    this.filterText.set(text);
  }
}
