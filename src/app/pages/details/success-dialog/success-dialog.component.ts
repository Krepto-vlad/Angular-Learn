import { Component, Inject } from "@angular/core";
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CommonModule } from "@angular/common";
import { Button } from "../../../shared/button/button.component";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-success-dialog',
  imports: [CommonModule, MatDialogModule, MatButtonModule, Button],
  templateUrl: './success-dialog.component.html',
  styleUrl: './success-dialog.component.css'
})
export class SuccessDialog {
  constructor(
    private dialogRef: MatDialogRef<SuccessDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { houseName: string }
  ) {}

  close() {
    this.dialogRef.close();
  }
}

