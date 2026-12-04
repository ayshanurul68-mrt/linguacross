import { Component, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  showBackToTop = false;
  isMenuOpen = false;

  // BUKA DAN TUTUP MOBILE MENU

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // TUTUP MENU SELEPAS PILIH HALAMAN

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  // TUTUP MENU APABILA TEKAN ESCAPE

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  // RESET MENU APABILA BERALIH KE DESKTOP

  @HostListener('window:resize')
  onWindowResize(): void {
    if (window.innerWidth > 768) {
      this.closeMenu();
    }
  }

  // PAPARKAN BUTANG KEMBALI KE ATAS

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 300;
  }

  // KEMBALI KE BAHAGIAN ATAS HALAMAN

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}
