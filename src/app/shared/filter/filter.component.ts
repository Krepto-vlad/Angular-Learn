import { Component, EventEmitter, Output } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { Button } from "../button/button.component";

@Component({
  selector: "app-filter",
  imports: [Button, ReactiveFormsModule],
  templateUrl: "./filter.component.html",
  styleUrl: "./filter.component.css",
})
export class Filter {
  @Output() filterChange = new EventEmitter<string>();

  filterForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      filter: ["", [Validators.minLength(3)]],
    });
  }

  get filterCtrl() {
    return this.filterForm.get("filter");
  }

  submitFilter(): void {
    this.submitted = true;

    if (this.filterForm.valid) {
      this.filterChange.emit(this.filterCtrl?.value);
    }
  }

  clearFilter(): void {
    this.filterForm.reset();
    this.filterChange.emit("");
    this.filterCtrl?.markAsUntouched();
    this.submitted = false;
  }

  onFocus(): void {
  
    this.submitted = false;
  }
}
