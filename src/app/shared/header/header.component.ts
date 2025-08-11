import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  imports: [RouterModule],
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
 logoUrl = 'assets/logo.svg';
}
