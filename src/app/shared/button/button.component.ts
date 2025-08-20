import { Component, Input  } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class Button {
  @Input() type: 'button' | 'submit' = 'button';
  @Input() ariaDisabled = false;
}
