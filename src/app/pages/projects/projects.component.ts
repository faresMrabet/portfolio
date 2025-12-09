import { Component, OnInit } from '@angular/core';
import { GithubService } from '../../core/services/github.service';
import { ProjectDisplay, ProjectCategory, CategoryFilter } from '../../core/models/project.model';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnInit {
  allProjects: ProjectDisplay[] = [];
  filteredProjects: ProjectDisplay[] = [];
  categoryFilters: CategoryFilter[] = [];
  selectedCategory: ProjectCategory = ProjectCategory.ALL;
  loading = true;
  error: string | null = null;

  constructor(private githubService: GithubService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.githubService.getPublicRepositories().subscribe({
      next: (data) => {
        this.allProjects = data;
        this.filteredProjects = data;
        this.initializeCategoryFilters();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading projects. Please check your connection or GitHub username.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  /**
   * Initialise les filtres de catégories avec le nombre de projets par catégorie
   */
  initializeCategoryFilters(): void {
    const categoryCounts = new Map<ProjectCategory, number>();

    // Compter les projets par catégorie
    this.allProjects.forEach(project => {
      project.categories.forEach(category => {
        categoryCounts.set(category, (categoryCounts.get(category) || 0) + 1);
      });
    });

    // Créer les filtres
    this.categoryFilters = [
      {
        category: ProjectCategory.ALL,
        count: this.allProjects.length,
        active: true
      },
      ...Object.values(ProjectCategory)
        .filter(cat => cat !== ProjectCategory.ALL && categoryCounts.has(cat))
        .map(category => ({
          category,
          count: categoryCounts.get(category) || 0,
          active: false
        }))
    ];
  }

  /**
   * Filtre les projets par catégorie
   */
  filterByCategory(category: ProjectCategory): void {
    this.selectedCategory = category;

    // Mettre à jour l'état actif des filtres
    this.categoryFilters.forEach(filter => {
      filter.active = filter.category === category;
    });

    // Filtrer les projets
    if (category === ProjectCategory.ALL) {
      this.filteredProjects = this.allProjects;
    } else {
      this.filteredProjects = this.allProjects.filter(project =>
        project.categories.includes(category)
      );
    }
  }

  /**
   * Retourne l'icône associée à une catégorie
   */
  getCategoryIcon(category: ProjectCategory): string {
    const icons: { [key in ProjectCategory]: string } = {
      [ProjectCategory.ALL]: '📦',
      [ProjectCategory.FLUTTER]: '📱',
      [ProjectCategory.ANGULAR]: '🌐',
      [ProjectCategory.JAVA]: '☕',
      [ProjectCategory.CPP]: '⚙️',
      [ProjectCategory.NODEJS]: '🟢',
      [ProjectCategory.PYTHON]: '🐍',
      [ProjectCategory.OTHER]: '🔧'
    };
    return icons[category];
  }
}
