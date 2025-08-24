import { Component } from '@angular/core';
import { ScrollObserver } from './scrollobserver.directive';

@Component({
  selector: 'app-root',
  imports: [ScrollObserver],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title: string = "Scroll Observer Directive.";
  currentScrollPosition = 0;
  scrolledToEnd = false;

  updateScrollPos(e: any) {
    this.currentScrollPosition = e.pos;
    this.scrolledToEnd = e.scrolledToEnd;
  }
}
