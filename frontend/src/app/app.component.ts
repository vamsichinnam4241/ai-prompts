import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    main { background-color: #f5f7fa; min-height: 100vh; font-family: 'Inter', sans-serif; }
    :host { display: block; }
  `]
})
export class AppComponent {
  title = 'frontend';
}
