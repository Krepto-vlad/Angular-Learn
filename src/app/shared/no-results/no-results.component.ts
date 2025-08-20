import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-no-results',
  imports: [],
  templateUrl: './no-results.component.html',
  styleUrl: './no-results.component.css'
})
export class NoResults {
    @Input() query = "";
}
