import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Resume } from './service/resume';
import { Footer } from './components/footer/footer';
import { Navbar } from './components/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Footer, Navbar],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements AfterViewInit {

  constructor(public resume: Resume) {}

  // 🌙 Toggle dark/light mode
  toggleTheme() {
    document.body.classList.toggle('light-theme');
  }

  // 🎨 Change primary accent color
  setThemeColor(color: string) {
    document.documentElement.style.setProperty('--primary', color);
  }

  ngAfterViewInit(): void {
    // ✅ Initialize AOS animations (if loaded via CDN)
    if ((window as any).AOS) {
      (window as any).AOS.init({ once: true, duration: 700 });
    }

    // ✅ Animate skill bars
    setTimeout(() => {
      const skillEls = document.querySelectorAll('.skill > i');
      skillEls.forEach((el, idx) => {
        const pct = this.resume.data.skills[idx]?.level ?? 0;
        setTimeout(() => (el as HTMLElement).style.width = pct + '%', idx * 120 + 300);
      });
    }, 300);
  }
}
