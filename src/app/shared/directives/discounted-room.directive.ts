import { Directive, ElementRef, Input, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[appDiscountedRoom]',
  standalone: false
})
export class DiscountedRoomDirective implements OnInit {
  @Input('appDiscountedRoom') isDiscounted: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    if (this.isDiscounted) {
      this.renderer.setStyle(this.el.nativeElement, 'border', '2px solid green');
      this.renderer.setAttribute(this.el.nativeElement, 'title', 'Special Discount!');
      this.renderer.addClass(this.el.nativeElement, 'discounted-room');
    }
  }
}
