import { Component, Input } from '@angular/core';
import { Hotel } from '../../../models/hotel.model';

@Component({
  selector: 'app-hotel-card',
  templateUrl: './hotel-card.component.html',
  styleUrl: './hotel-card.component.scss',
  standalone: false
})
export class HotelCardComponent {
  @Input() hotel!: Hotel;
}
