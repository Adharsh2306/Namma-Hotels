import { FullyBookedDirective } from './fully-booked.directive';
import { ElementRef, Renderer2 } from '@angular/core';

describe('FullyBookedDirective', () => {
  it('should create an instance', () => {
    // Mock ElementRef and Renderer2
    const elMock = {} as ElementRef;
    const rendererMock = {} as Renderer2;
    const directive = new FullyBookedDirective(elMock, rendererMock);
    expect(directive).toBeTruthy();
  });
});
