import { Component, HostListener, inject } from '@angular/core';
import { HireModalService } from '../../../core/services/hire-modal.service';

@Component({
  selector: 'app-hire-modal',
  imports: [],
  templateUrl: './hire-modal.html',
  styleUrl: './hire-modal.scss',
})
export class HireModal {
  protected readonly hireModal = inject(HireModalService);

  protected readonly whatsappUrl = 'https://wa.me/573133259753';
  protected readonly emailUrl =
    'https://mail.google.com/mail/?view=cm&fs=1&to=andreslazaro20188@gmail.com&su=Contacto%20desde%20tu%20portafolio';

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.hireModal.isOpen()) {
      this.hireModal.close();
    }
  }

  protected close(): void {
    this.hireModal.close();
  }
}
