
import { Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-header',
  imports: [MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  theme = signal<'dark' | 'light'>(localStorage.getItem('theme') === 'light' ? 'light' : 'dark');

  constructor() {
    this.applyTheme();
  }

  toggleTheme() {
    this.theme.set(this.theme() === 'dark' ? 'light' : 'dark');
    localStorage.setItem('theme', this.theme());
    this.applyTheme();
  }

  applyTheme() {
    const root = document.documentElement;
    if (this.theme() === 'light') {
      root.classList.add('light-theme');
    } else {
      root.classList.remove('light-theme');
    }
  }
}
