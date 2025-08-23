import { Component, EventEmitter, Output, inject } from "@angular/core";
import { ReactiveFormsModule, FormBuilder, Validators } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Button } from "../button/button.component";

@Component({
  selector: "app-rental-application-form",
  imports: [ReactiveFormsModule, CommonModule, Button],
  templateUrl: "./rental-application-form.component.html",
  styleUrl: "./rental-application-form.component.css",
})
export class RentalApplicationForm {
  private readonly fb = inject(FormBuilder);

  @Output() formSubmitted = new EventEmitter<{
    firstName: string;
    lastName: string;
    email: string;
  }>();

  submitted = false;

  applicationForm = this.fb.group({
    firstName: ["", [Validators.required, Validators.minLength(3)]],
    lastName: ["", [Validators.required, Validators.minLength(3)]],
    email: ["", [Validators.required, Validators.email]],
  });

  submit() {
    this.submitted = true;
    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const { firstName, lastName, email } = this.applicationForm.value;
    this.formSubmitted.emit({
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      email: email ?? "",
    });

    this.submitted = false;
  }

  get firstNameCtrl() {
    return this.applicationForm.get("firstName");
  }
  get lastNameCtrl() {
    return this.applicationForm.get("lastName");
  }
  get emailCtrl() {
    return this.applicationForm.get("email");
  }
}
