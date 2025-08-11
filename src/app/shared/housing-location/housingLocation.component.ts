import { Component, input } from '@angular/core';
import { HousingLocationInfo } from '../../shared/housing-location/housinglocation';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-housing-location',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './housingLocation.component.html',
  styleUrl: './housingLocation.component.css'
})
export class HousingLocation {
  housingLocation = input.required<HousingLocationInfo>();
}
