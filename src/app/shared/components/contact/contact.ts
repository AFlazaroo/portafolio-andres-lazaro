import { Component, inject } from '@angular/core';
import { HireModalService } from '../../../core/services/hire-modal.service';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly hireModal = inject(HireModalService);

  protected openHireModal(): void {
    this.hireModal.open();
  }
}
