import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavigationMenu } from '../navigation/navigation.component';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  imports: [NavigationMenu, RouterModule],
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
 logoUrl = 'assets/logo.svg';
}
