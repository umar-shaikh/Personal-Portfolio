import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="projects-page section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-label">Portfolio</div>
          <h2 class="section-title">All Projects</h2>
          <p class="section-desc">A collection of my work across web development, APIs, and developer tools.</p>
        </div>

        <!-- Filter -->
        <div class="filter-bar">
          <button
            *ngFor="let cat of categories"
            [class.active]="activeCategory === cat"
            (click)="filterProjects(cat)"
            class="filter-btn">
            {{cat}}
          </button>
        </div>

        <!-- Projects Grid -->
        <div class="projects-grid" *ngIf="!loading">
          <div class="project-card" *ngFor="let project of filteredProjects; let i = index" [style.animationDelay]="i * 0.1 + 's'">
            <div class="project-header">
              <div class="project-id">{{getProjectId(i)}}</div>
              <span class="badge" [class.badge-active]="project.status === 'active'" [class.badge-archived]="project.status === 'archived'">
                {{project.status}}
              </span>
            </div>

            <h3 class="project-title">{{project.title}}</h3>
            <p class="project-desc">{{project.description}}</p>

            <div class="project-tech">
              <span *ngFor="let tech of getTechStack(project.tech_stack)">{{tech.trim()}}</span>
            </div>

            <div class="project-footer">
              <span class="project-category">{{project.category}}</span>
              <div class="project-links">
                <a *ngIf="project.github_url" [href]="project.github_url" target="_blank" rel="noopener noreferrer" class="link-icon" title="View Code">
                  <i class="fab fa-github"></i>
                </a>
                <a *ngIf="project.live_url" [href]="project.live_url" target="_blank" rel="noopener noreferrer" class="link-icon" title="Live Demo">
                  <i class="fas fa-external-link-alt"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="loading">
          <div class="spinner"></div>
          <p>Loading projects...</p>
        </div>

        <!-- Empty State -->
        <div class="empty-state" *ngIf="!loading && filteredProjects.length === 0">
          <i class="fas fa-folder-open"></i>
          <p>No projects found in this category.</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-page {
      padding-top: calc(var(--nav-height) + var(--space-xl));
    }

    .filter-bar {
      display: flex;
      justify-content: center;
      gap: var(--space-sm);
      margin-bottom: var(--space-xl);
      flex-wrap: wrap;
    }

    .filter-btn {
      padding: 0.6rem 1.25rem;
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      background: transparent;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      color: var(--color-text-muted);
      cursor: pointer;
      transition: all var(--transition-base);
    }

    .filter-btn:hover {
      border-color: var(--color-border-hover);
      color: var(--color-text);
    }

    .filter-btn.active {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: var(--color-bg);
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: var(--space-lg);
    }

    .project-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-xl);
      position: relative;
      overflow: hidden;
      transition: all var(--transition-base);
      opacity: 0;
      animation: fadeIn 0.5s ease forwards;
    }

    .project-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 3px;
      background: linear-gradient(90deg, var(--color-accent), var(--color-accent-hover));
      transform: scaleX(0);
      transform-origin: left;
      transition: transform var(--transition-base);
    }

    .project-card:hover {
      border-color: var(--color-border-hover);
      transform: translateY(-4px);
      box-shadow: 0 15px 30px rgba(0, 0, 0, 0.3);
    }

    .project-card:hover::before {
      transform: scaleX(1);
    }

    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-lg);
    }

    .project-id {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.1em;
      color: var(--color-text-faded);
    }

    .project-title {
      font-family: var(--font-display);
      font-size: 1.3rem;
      font-weight: 700;
      margin-bottom: var(--space-md);
    }

    .project-desc {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.7;
      margin-bottom: var(--space-lg);
    }

    .project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
      margin-bottom: var(--space-lg);
    }

    .project-tech span {
      font-family: var(--font-mono);
      font-size: 0.6rem;
      padding: 0.35rem 0.6rem;
      background: var(--color-bg-secondary);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
      color: var(--color-text-muted);
    }

    .project-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: var(--space-md);
      border-top: 1px solid var(--color-border);
    }

    .project-category {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--color-accent);
    }

    .project-links {
      display: flex;
      gap: var(--space-sm);
    }

    .link-icon {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
      color: var(--color-text-muted);
      transition: all var(--transition-fast);
    }

    .link-icon:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }

    .loading-state,
    .empty-state {
      text-align: center;
      padding: var(--space-2xl) 0;
      color: var(--color-text-muted);
    }

    .empty-state i {
      font-size: 3rem;
      margin-bottom: var(--space-md);
      color: var(--color-text-faded);
    }

    @media (max-width: 768px) {
      .projects-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProjectsComponent implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  loading = true;
  categories: string[] = ['All'];
  activeCategory = 'All';

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.loading = true;
    this.apiService.getProjects().subscribe({
      next: (response) => {
        if (response.success) {
          this.projects = response.data;
          this.filteredProjects = this.projects;
          this.extractCategories();
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading projects:', error);
        // Use fallback data if API is not available
        this.useFallbackData();
        this.loading = false;
      }
    });
  }

  extractCategories() {
    const cats = new Set(this.projects.map(p => p.category));
    this.categories = ['All', ...Array.from(cats)];
  }

  filterProjects(category: string) {
    this.activeCategory = category;
    if (category === 'All') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(p => p.category === category);
    }
  }

  getTechStack(techStack: string): string[] {
    return techStack.split(',').map(t => t.trim());
  }

  getProjectId(index: number): string {
    return String(index + 1).padStart(3, '0');
  }

  private useFallbackData() {
    this.projects = [
      {
        id: 1,
        title: 'Flandell - A Dating App for the Modern Era',
        description: 'A full-stack dating application with user profiles, matching algorithm, chat functionality, and location-based services.',
        tech_stack: '.NET , Angular, MSSQL, SignalR, Azure, Docker, Git',
        github_url: 'https://github.com/umar-shaikh/DatingAppTest',
        category: 'Web App',
        status: 'active',
        created_at: '2024-01-15',
        updated_at: '2024-01-15'
      },
      {
        id: 2,
        title: 'Logistics CRM - Streamlining Supply Chain Management',
        description: 'A customer relationship management system tailored for logistics companies, featuring client management, shipment tracking, invoicing, and analytics dashboard.',
        tech_stack: 'Php, Laravel, MySQL, Angular, Chart.js',
        github_url: 'https://github.com/umar-shaikh/LogisticsCRM',
        category: 'Web App',
        status: 'active',
        created_at: '2024-02-20',
        updated_at: '2024-02-20'
      },
      {
        id: 3,
        title: 'Finance Tracker - Personal Budgeting and Expense Management',
        description: 'A personal finance tracker app for managing budgets, expenses, and financial goals.',
        tech_stack: '.NET MVC, Angular, MSSQL, Bootstrap, Git',
        github_url: 'https://github.com/umar-shaikh/FinanceTracker',
        category: 'CMS',
        status: 'active',
        created_at: '2024-03-10',
        updated_at: '2024-03-10'
      },
      {
        id: 4,
        title: 'Employee Management App',
        description: 'A comprehensive employee management application for tracking employee information, performance, and attendance.',
        tech_stack: '.NET, Angular, SQL Server',
        github_url: 'https://github.com/umar-shaikh/EmployeeManagement',
        category: 'Application',
        status: 'active',
        created_at: '2024-04-05',
        updated_at: '2024-04-05'
      },
      {
        id: 5,
        title: 'RestaurantCRM - Customer Relationship Management for Restaurants',
        description: 'A customer relationship management solution for restaurants, enabling efficient management of customer interactions and orders.',
        tech_stack: 'Php, laravel, MySQL, Bootstrap, Angular, ',
        github_url: 'https://github.com/umar-shaikh/RestaurantCRM-laravel-',
        category: 'Application',
        status: 'active',
        created_at: '2024-05-12',
        updated_at: '2024-05-12'
      },
      
    ];
    this.filteredProjects = this.projects;
    this.extractCategories();
  }
}
