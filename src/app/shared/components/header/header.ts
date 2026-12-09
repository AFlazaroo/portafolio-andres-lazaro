import { Component, inject } from '@angular/core';
import { HireModalService } from '../../../core/services/hire-modal.service';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  private readonly hireModal = inject(HireModalService);

  protected openHireModal(): void {
    this.hireModal.open();
  }
}
