import { Component } from '@angular/core';

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  badge: string;
  description: string;
}

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly experiences: ExperienceItem[] = [
    {
      role: 'Desarrollador de Software',
      company: 'Outsourcing S.A.S BIC',
      period: 'Junio 2026 – Actual',
      location: 'Bogotá, Colombia (Remoto)',
      badge: 'OS',
      description:
        'Análisis, diseño, desarrollo, pruebas, implementación y optimización de soluciones de software con C#, .NET, Blazor y MySQL, además de iniciativas con modelos LLM, Transformers y agentes de IA para automatización y mejora de procesos.',
    },
    {
      role: 'Soporte TI',
      company: 'MYA Technology',
      period: 'Octubre 2024 – Noviembre 2025',
      location: 'Bogotá, Colombia (Presencial)',
      badge: 'MT',
      description:
        'Soporte técnico y operativo a plataformas tecnológicas en entornos productivos, administración básica de servidores, redes y servicios, monitoreo, resolución de incidentes, gestión de datos operativos y apoyo en despliegues.',
    },
    {
      role: 'Desarrollador de Software',
      company: 'Freelance',
      period: 'Julio 2023 – Actual',
      location: 'Bogotá, Colombia (Remoto)',
      badge: 'FL',
      description:
        'Diseño, desarrollo e implementación de soluciones E2E para distintos sectores con arquitectura MVC y REST, integrando microservicios, bases de datos relacionales y NoSQL, automatización de procesos y mantenimiento evolutivo.',
    },
  ];
}
