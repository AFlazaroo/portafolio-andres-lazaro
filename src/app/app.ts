import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { IntroLoader } from './shared/components/intro-loader/intro-loader';
import { HireModal } from './shared/components/hire-modal/hire-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, IntroLoader, HireModal],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('portafolio_web');
}
