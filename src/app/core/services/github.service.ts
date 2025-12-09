import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Project, ProjectDisplay, ProjectCategory } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class GithubService {
  private readonly API_URL = 'https://api.github.com';
  private readonly username = 'faresMrabet';

  // Header obligatoire pour récupérer tous les champs GitHub (notamment les topics)
  private readonly headers = new HttpHeaders({
    'Accept': 'application/vnd.github.mercy-preview+json'
  });

  constructor(private http: HttpClient) { }

  /**
   * Récupère tous les repositories publics de l'utilisateur avec le header GitHub
   */
  getPublicRepositories(): Observable<ProjectDisplay[]> {
    return this.http.get<Project[]>(
      `${this.API_URL}/users/${this.username}/repos?sort=updated&per_page=100`,
      { headers: this.headers }
    )
      .pipe(
        map(repos => repos
          .filter(repo => !repo.name.includes('fork'))
          .map(repo => this.mapToProjectDisplay(repo))
        )
      );
  }

  /**
   * Récupère un repository spécifique par son nom avec le header GitHub
   */
  getRepositoryByName(repoName: string): Observable<ProjectDisplay> {
    return this.http.get<Project>(
      `${this.API_URL}/repos/${this.username}/${repoName}`,
      { headers: this.headers }
    )
      .pipe(
        map(repo => this.mapToProjectDisplay(repo))
      );
  }

  /**
   * Mappe un objet Project de l'API GitHub vers ProjectDisplay
   */
  private mapToProjectDisplay(repo: Project): ProjectDisplay {
    const categories = this.categorizeProject(repo);

    return {
      id: repo.id,
      title: repo.name,
      description: repo.description || 'Aucune description disponible',
      createdAt: new Date(repo.created_at),
      updatedAt: new Date(repo.updated_at),
      technologies: this.extractTechnologies(repo),
      githubUrl: repo.html_url,
      demoUrl: repo.homepage || null,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      category: categories[0] || ProjectCategory.OTHER,
      categories: categories
    };
  }

  /**
   * Extrait les technologies depuis les topics et le langage principal
   */
  private extractTechnologies(repo: Project): string[] {
    const technologies: string[] = [];

    if (repo.language) {
      technologies.push(repo.language);
    }

    if (repo.topics && repo.topics.length > 0) {
      technologies.push(...repo.topics);
    }

    return [...new Set(technologies)]; // Supprime les doublons
  }

  /**
   * Catégorise automatiquement un projet selon son langage et ses topics
   */
  private categorizeProject(repo: Project): ProjectCategory[] {
    const categories: ProjectCategory[] = [];
    const language = repo.language?.toLowerCase() || '';
    const topics = repo.topics?.map(t => t.toLowerCase()) || [];

    // Flutter / Mobile
    if (language === 'dart' || topics.includes('flutter') || topics.includes('mobile')) {
      categories.push(ProjectCategory.FLUTTER);
    }

    // Angular / Web
    if (language === 'typescript' || topics.includes('angular') || topics.includes('web') || topics.includes('frontend')) {
      categories.push(ProjectCategory.ANGULAR);
    }

    // Java
    if (language === 'java' || topics.includes('java') || topics.includes('spring')) {
      categories.push(ProjectCategory.JAVA);
    }

    // C++
    if (language === 'c++' || language === 'cpp' || topics.includes('cpp') || topics.includes('c++')) {
      categories.push(ProjectCategory.CPP);
    }

    // Node.js / Backend
    if (language === 'javascript' && (topics.includes('nodejs') || topics.includes('backend') || topics.includes('express'))) {
      categories.push(ProjectCategory.NODEJS);
    }

    // Python
    if (language === 'python' || topics.includes('python') || topics.includes('django') || topics.includes('flask')) {
      categories.push(ProjectCategory.PYTHON);
    }

    // Si aucune catégorie trouvée, ajouter "Autres"
    if (categories.length === 0) {
      categories.push(ProjectCategory.OTHER);
    }

    return categories;
  }
}
