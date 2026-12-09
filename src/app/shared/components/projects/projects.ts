import { Component } from '@angular/core';

export interface ProjectItem {
  id: string;
  name: string;
  badge: string;
  description: string;
  url: string;
  ctaLabel: string;
  isLiveSite: boolean;
}

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects: ProjectItem[] = [
    {
      id: 'berrygood',
      name: 'BerryGood Agencia',
      badge: 'Web · IA',
      description:
        'Agencia de ingeniería, automatización inteligente y agentes de IA enfocada en el crecimiento digital y desarrollo de software a la medida.',
      url: 'https://www.berrygoodagencia.com/',
      ctaLabel: 'Visitar Sitio Web',
      isLiveSite: true,
    },
    {
      id: 'preicfes-gratuito',
      name: 'PreIcfes Gratuito',
      badge: 'Web · EdTech',
      description:
        'Plataforma educativa en Colombia orientada a brindar apoyo académico, clases gratuitas y orientación para las Pruebas Saber 11 (ICFES).',
      url: 'https://www.preicfesgratuito.com/',
      ctaLabel: 'Visitar Sitio Web',
      isLiveSite: true,
    },
    {
      id: 'andina-trading',
      name: 'AndinaTrading',
      badge: 'Java · TypeScript',
      description:
        'Plataforma de inversión financiera para gestionar transacciones de acciones en bolsa de valores, portafolio y notificaciones en tiempo real.',
      url: 'https://github.com/AFlazaroo/AndinaTrading',
      ctaLabel: 'Ver en GitHub',
      isLiveSite: false,
    },
    {
      id: 'cultivgrow',
      name: 'CultivGrow',
      badge: 'Dart · Flutter',
      description:
        'Aplicación móvil de gestión y enseñanza de cultivos que combina tecnología e información agrícola para impulsar la productividad sostenible.',
      url: 'https://github.com/AFlazaroo/CultivGrow',
      ctaLabel: 'Ver en GitHub',
      isLiveSite: false,
    },
    {
      id: 'cartmaster-bed',
      name: 'CartMaster-BED',
      badge: 'Java · Spring Boot',
      description:
        'Backend RESTful con Spring Boot y MySQL para gestionar usuarios, clientes, operaciones financieras y autenticación mediante JPA.',
      url: 'https://github.com/AFlazaroo/CartMaster-BED',
      ctaLabel: 'Ver en GitHub',
      isLiveSite: false,
    },
    {
      id: 'nomi-bosq',
      name: 'Nomi-Bosq',
      badge: 'Python · Flask',
      description:
        'Aplicación web de gestión de nómina desarrollada con Python, Flask y MySQL para administrar liquidaciones de forma escalable y segura.',
      url: 'https://github.com/AFlazaroo/Nomi-Bosq',
      ctaLabel: 'Ver en GitHub',
      isLiveSite: false,
    },
  ];
}
