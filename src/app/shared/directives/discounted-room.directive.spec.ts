import { DiscountedRoomDirective } from './discounted-room.directive';
import { ElementRef, Renderer2 } from '@angular/core';

describe('DiscountedRoomDirective', () => {
  it('should create an instance', () => {
     // Mock ElementRef and Renderer2
    const elMock = {} as ElementRef;
    const rendererMock = {} as Renderer2;
    const directive = new DiscountedRoomDirective(elMock, rendererMock);
    expect(directive).toBeTruthy();
  });
});
