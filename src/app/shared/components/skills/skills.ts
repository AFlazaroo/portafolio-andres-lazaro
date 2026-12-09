import { Component } from '@angular/core';

export interface SkillBar {
  name: string;
  level: number;
}

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly skillBars: SkillBar[] = [
    { name: 'Java, Spring Boot & .NET / C#', level: 90 },
    { name: 'Python, Flask & ETL / Data Pipelines', level: 88 },
    { name: 'SQL, Oracle APEX & Cloud', level: 95 },
    { name: 'Angular, JavaScript & REST APIs', level: 85 },
    { name: 'Docker, Git, LLMs & RAG', level: 82 },
  ];
}
