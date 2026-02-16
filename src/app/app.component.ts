import { Component } from '@angular/core';

type Tab = 'search' | 'random';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  activeTab: Tab = 'search';
}
