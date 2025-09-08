import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'src/app/shared/button/button.component';

@Component({
  selector: 'app-not-found',
  imports: [RouterModule, Button],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.css'
})
export class NotFound {

}
