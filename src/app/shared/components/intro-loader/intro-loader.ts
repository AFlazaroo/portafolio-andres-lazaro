import { Component, OnDestroy, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-intro-loader',
  imports: [],
  templateUrl: './intro-loader.html',
  styleUrl: './intro-loader.scss',
})
export class IntroLoader implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  protected readonly letters = Array.from('Andrés Felipe Lázaro Orjuela');
  protected readonly roles = [
    { label: 'Ingeniero de Sistemas', bracketed: true },
    { label: 'Full-Stack', bracketed: false },
    { label: 'Data & AI', bracketed: false },
  ];

  protected readonly visible = signal(true);
  protected readonly leaving = signal(false);

  private leaveTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    if (!this.isBrowser) {
      return;
    }

    document.body.style.overflow = 'hidden';

    this.leaveTimer = setTimeout(() => {
      this.startExit();
    }, 2700);
  }

  ngOnDestroy(): void {
    this.clearTimers();
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }
  }

  protected skip(): void {
    if (!this.visible() || this.leaving()) {
      return;
    }
    this.clearTimers();
    this.startExit();
  }

  private startExit(): void {
    this.leaving.set(true);
    if (this.isBrowser) {
      document.body.style.overflow = '';
    }

    this.hideTimer = setTimeout(() => {
      this.visible.set(false);
    }, 650);
  }

  private clearTimers(): void {
    if (this.leaveTimer !== null) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = null;
    }
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
}
