import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef, } from '@angular/material/dialog';
import { Button } from "../../../shared/button/button.component";
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-application-dialog',
  imports: [
    CommonModule, 
    MatDialogModule, 
    MatButtonModule,
    MatIconModule,
    Button,
  ],
  styleUrl: "./application-dialog.component.css",
  templateUrl: "./application-dialog.component.html",
})
export class ApplicationDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ApplicationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { firstName: string; lastName: string; email: string }
  ) {}

  onConfirm() {
    this.dialogRef.close(true);
  }
  
  onCancel() {
    this.dialogRef.close(false);
  }
}
