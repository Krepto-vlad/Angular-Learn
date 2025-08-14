import { Component, Input  } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class Button {
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
}
