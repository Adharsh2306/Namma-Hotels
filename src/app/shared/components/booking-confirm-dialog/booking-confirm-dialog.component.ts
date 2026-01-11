import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-booking-confirm-dialog',
  templateUrl: './booking-confirm-dialog.component.html',
  styleUrl: './booking-confirm-dialog.component.scss',
  standalone: false
})
export class BookingConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<BookingConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onNoClick(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}
