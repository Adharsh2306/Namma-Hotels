import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Promotion {
  code: string;
  discountPercentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class PromotionService {
  private promotions: Promotion[] = [
    { code: 'SUMMER20', discountPercentage: 20 },
    { code: 'WELCOME10', discountPercentage: 10 },
    { code: 'BLR50', discountPercentage: 50 }
  ];

  validatePromoCode(code: string): Observable<Promotion | null> {
    const promo = this.promotions.find(p => p.code === code.toUpperCase());
    return of(promo || null);
  }
}
