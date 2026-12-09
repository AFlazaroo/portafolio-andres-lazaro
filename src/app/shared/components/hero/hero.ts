import { Component, inject } from '@angular/core';
import { HireModalService } from '../../../core/services/hire-modal.service';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly hireModal = inject(HireModalService);

  protected openHireModal(): void {
    this.hireModal.open();
  }
  protected readonly skills: string[] = [
    'Java',
    'Python',
    'C#',
    'JavaScript',
    'SQL',
    'Spring Boot',
    'Flask',
    'Angular',
    '.NET',
    'Oracle APEX',
    'REST APIs',
    'Docker',
    'Git',
    'ETL/ELT',
    'Data Pipelines',
    'Cloud',
    'LLMs',
    'RAG',
  ];
}
