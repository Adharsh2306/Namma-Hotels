import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Hotel, Review } from '../../models/hotel.model';
import { HotelService } from '../../core/services/hotel.service';
import { AuthService } from '../../core/services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-hotel-detail-container',
  templateUrl: './hotel-detail.container.html',
  styleUrl: './hotel-detail.container.scss',
  standalone: false
})
export class HotelDetailContainerComponent implements OnInit {
  hotel$!: Observable<Hotel | undefined>;
  newReviewRating = 5;
  newReviewComment = '';
  showReviewForm = false;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService,
    public authService: AuthService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.hotel$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.hotelService.getHotelById(id);
      })
    );
  }

  submitReview(hotelId: number) {
    if (!this.newReviewComment.trim()) return;

    this.authService.currentUser$.subscribe(user => {
      if (user) {
        const review: Review = {
          userName: user.username,
          rating: this.newReviewRating,
          comment: this.newReviewComment,
          date: new Date().toISOString().split('T')[0]
        };

        this.hotelService.addReview(hotelId, review).subscribe(() => {
          this.snackBar.open('Review Posted!', 'Close', { duration: 3000 });
          this.newReviewComment = '';
          this.newReviewRating = 5;
          this.showReviewForm = false;
        });
      } else {
        this.snackBar.open('Please login to review', 'Close', { duration: 3000 });
      }
    });
  }
}
