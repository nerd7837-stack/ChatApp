import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  toggleTheme() {
    document.body.classList.toggle('dark-theme');
  }
}
