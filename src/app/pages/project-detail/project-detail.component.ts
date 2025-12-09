import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GithubService } from '../../core/services/github.service';
import { ProjectDisplay } from '../../core/models/project.model';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent implements OnInit {
  project: ProjectDisplay | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private githubService: GithubService
  ) {}

  ngOnInit(): void {
    const projectName = this.route.snapshot.paramMap.get('name');
    if (projectName) {
      this.loadProject(projectName);
    } else {
      this.error = 'Nom du projet non spécifié';
      this.loading = false;
    }
  }

  loadProject(name: string): void {
    this.githubService.getRepositoryByName(name).subscribe({
      next: (data) => {
        this.project = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Projet non trouvé ou erreur lors du chargement';
        this.loading = false;
        console.error('Erreur:', err);
      }
    });
  }
}
