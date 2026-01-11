import { Directive, ElementRef, Input, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[appFullyBooked]',
  standalone: false
})
export class FullyBookedDirective implements OnInit {
  @Input('appFullyBooked') isFullyBooked: boolean = false;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    if (this.isFullyBooked) {
      this.renderer.setStyle(this.el.nativeElement, 'opacity', '0.6');
      this.renderer.setStyle(this.el.nativeElement, 'pointer-events', 'none');
      this.renderer.addClass(this.el.nativeElement, 'fully-booked');
    }
  }
}
