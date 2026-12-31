import { Component } from '@angular/core';

export type PortfolioFilter = 'Todos' | 'Webs' | 'Juegos';

export interface PortfolioProject {
  id: string;
  title: string;
  kind: 'Web App' | 'Juego' | 'Experimento';
  group: 'Webs' | 'Juegos';
  badgeClass: string;
  previewLabel: string;
  previewUrl: string;
  description: string;
  tags: string[];
  url: string;
  ctaLabel: string;
}

@Component({
  selector: 'app-main-component',
  standalone: false,
  styleUrl: './main-component.css',
  templateUrl: './main-component.html'
})
export class MainComponent {
  currentYear = new Date().getFullYear();
  activeFilter: PortfolioFilter = 'Todos';
previewErrors: Record<string, boolean> = {};
  readonly gitlabProfileUrl = 'https://github.com/arfomati08-dev08';

  readonly projects: PortfolioProject[] = [
    {
      id: 'geek-store',
      title: 'Nexus Geek Store (Firestore)',
      kind: 'Web App',
      group: 'Webs',
      badgeClass: 'bg-info text-dark',
      previewLabel: 'CRUD · Transacciones · Balance',
      previewUrl: '',
      description:
        'Tienda friki dinámica con Cloud Firestore: multi-categoría, hasta 4 fotos, límite por compra, descuento transaccional de stock, auditoría de cambios y gráfico de balance.',
      tags: ['Angular', 'Firestore', 'TypeScript', 'Bootstrap'],
      url: 'https://TU_USUARIO.gitlab.io/nexus-geek-store/',
      ctaLabel: 'Visitar Tienda'
    },
    {
      id: 'chroma-wcag',
      title: 'ChromaWCAG Studio',
      kind: 'Web App',
      group: 'Webs',
      badgeClass: 'bg-primary',
      previewLabel: 'WCAG 2.1 · CSS/JSON',
      previewUrl: 'assets/previews/palette.png',
      description:
        'Generador de paletas armónicas con bloqueo por swatch, regeneración con barra espaciadora, ratios AA/AAA en vivo y exportación a variables CSS o JSON.',
      tags: ['Angular', 'WCAG 2.1', 'Color Engine'],
      url: 'https://arfomati08-dev08.github.io/palette-generator/',
      ctaLabel: 'Abrir Studio'
    },
    {
      id: 'media-finder',
      title: 'Buscador Multimedia',
      kind: 'Web App',
      group: 'Webs',
      badgeClass: 'bg-info text-dark',
      previewLabel: 'Libros · Cómics · Cine · Juegos',
      previewUrl: 'assets/previews/chroma-wcag.png',
      description:
        'Explorador unificado para libros, cómics, series, películas y videojuegos con filtros cruzados y vista de detalle.',
      tags: ['Angular', 'APIs', 'TypeScript'],
      url: 'https://arfomati08-dev08.github.io/media-searcher/',
      ctaLabel: 'Visitar Web'
    },
    {
      id: 'nasa-dashboard',
      title: 'Dashboard de la NASA',
      kind: 'Experimento',
      group: 'Webs',
      badgeClass: 'bg-warning text-dark',
      previewLabel: 'Telemetría & Datos Espaciales',
      previewUrl: 'assets/previews/telemetry.png',
      description:
        'Panel de visualización de datos espaciales con enfoque en lectura rápida, tarjetas métricas y exploración interactiva.',
      tags: ['Angular', 'Data Viz', 'REST API'],
      url: 'https://arfomati08-dev08.github.io/space-telemetry/',
      ctaLabel: 'Ver Demo'
    },
    {
      id: 'periodic-table',
      title: 'Tabla Periódica Interactiva',
      kind: 'Experimento',
      group: 'Webs',
      badgeClass: 'bg-warning text-dark',
      previewLabel: 'Elementos & Propiedades',
      previewUrl: 'assets/previews/periodic.png',
      description:
        'Consulta interactiva de elementos químicos con organización visual por grupos y ficha de propiedades.',
      tags: ['Angular', 'CSS Grid', 'TypeScript'],
      url: 'https://arfomati08-dev08.github.io/periodic-table/',
      ctaLabel: 'Ver Demo'
    },
    {
      id: 'sparking-zero-team',
      title: 'Sparking! ZERO Team Builder',
      kind: 'Juego',
      group: 'Juegos',
      badgeClass: 'bg-danger',
      previewLabel: 'Roster & Composición',
      previewUrl: 'assets/previews/sparking.png',
      description:
        'Constructor de equipos para Dragon Ball: Sparking! ZERO con gestión de slots y base preparada para compartir/guardar builds.',
      tags: ['Angular', 'Game Tool', 'State'],
      url: 'https://arfomati08-dev08.github.io/game-team-builder/',
      ctaLabel: 'Probar Builder'
    }
  ];

  get filteredProjects(): PortfolioProject[] {
    if (this.activeFilter === 'Todos') return this.projects;
    return this.projects.filter(p => p.group === this.activeFilter);
  }

  setFilter(filter: PortfolioFilter): void {
    this.activeFilter = filter;
  }
}