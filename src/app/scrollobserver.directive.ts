import {
  Directive, HostListener, Output, EventEmitter
}
from '@angular/core';

@Directive({
  selector: '[scrollObserver]',
})
export class ScrollObserver {
  @Output() scrolled = new EventEmitter<any>();

  @HostListener('scroll', ['$event'])
  onScroll(event:any) {
    let target = event.target;
    let scrolledToEnd = false;
    let limit = target.scrollHeight - target.clientHeight;
    
    console.log(event.target.scrollTop, limit);
    if (event.target.scrollTop === limit) {
      scrolledToEnd = true;
    }

    this.scrolled.emit({
      pos: event.target.scrollTop,
      scrolledToEnd
    })
  }
}