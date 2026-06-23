import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Resume } from '../../models/resume.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="about-page section">
      <div class="container">
        <!-- Hero -->
        <div class="about-hero">
          <div class="about-image">
            <div class="image-frame">
              <div class="image-placeholder">
                <i class="fas fa-user"></i>
              </div>
            </div>
          </div>
          <div class="about-intro">
            <div class="section-label">About Me</div>
            <h1 class="about-title">Umar Shaikh</h1>
            <p class="about-role">Full Stack Developer &amp; Avid Coder</p>
            <p class="about-education">
              <i class="fas fa-graduation-cap"></i>
              Bachelor of Engineering in Information Technology
            </p>
            <div class="about-actions">
              <a [href]="downloadUrl" class="btn btn-primary" *ngIf="resume">
                <i class="fas fa-download"></i> Download Resume
              </a>
              <span class="no-resume" *ngIf="!resume && !loading">
                <i class="fas fa-info-circle"></i> Resume coming soon
              </span>
              <a routerLink="/contact" class="btn">
                <i class="fas fa-envelope"></i> Contact Me
              </a>
            </div>
          </div>
        </div>

        <!-- Bio -->
        <div class="about-bio">
          <h2>My Story</h2>
          <p>
            I'm Umar Shaikh, a passionate Full Stack Developer with a Bachelor of Engineering degree in Information Technology.
            My journey in coding began during my college years, and since then, I've been constantly learning and building
            things that live on the internet.
          </p>
          <p>
            I specialize in building web applications using .NET & PHP on the backend and modern JavaScript frameworks like Angular
            on the frontend. I'm comfortable working across the entire stack - from designing database schemas and building
            REST APIs to creating responsive user interfaces and deploying applications.
          </p>
          <p>
            When I'm not coding, you'll find me exploring new technologies, 
            writing about my experiences in the world of software development. I believe in writing clean,
            maintainable code and creating applications that provide real value to users.
          </p>
        </div>

        <!-- Skills -->
        <div class="about-skills">
          <h2>Skills & Expertise</h2>
          <div class="skills-detail">
            <div class="skill-group" *ngFor="let group of skillGroups">
              <h3>{{group.name}}</h3>
              <div class="skill-tags">
                <span *ngFor="let skill of group.skills" class="skill-tag">
                  <i [class]="skill.icon" *ngIf="skill.icon"></i>
                  {{skill.name}}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Experience -->
        <div class="about-experience">
          <h2>Experience</h2>
          <div class="timeline">
            <div class="timeline-item" *ngFor="let exp of experiences">
              <div class="timeline-marker"></div>
              <div class="timeline-content">
                <span class="timeline-period">{{exp.period}}</span>
                <h3>{{exp.role}}</h3>
                <p class="timeline-company">{{exp.company}}</p>
                <p class="timeline-desc">{{exp.description}}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="about-education-section">
          <h2>Education</h2>
          <div class="education-card">
            <div class="edu-icon">
              <i class="fas fa-university"></i>
            </div>
            <div class="edu-content">
              <h3>Bachelor of Engineering in Information Technology</h3>
              <p class="edu-institution">SPPU</p>
              <p class="edu-year">Graduated: 2025</p>
              <p class="edu-desc">
                Specialized in web development, database management, and software engineering.
                Completed coursework in Data Structures, Algorithms, Computer Networks, and Web Technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about-page {
      padding-top: calc(var(--nav-height) + var(--space-xl));
    }

    .about-hero {
      display: grid;
      grid-template-columns: 300px 1fr;
      gap: var(--space-2xl);
      align-items: start;
      margin-bottom: var(--space-2xl);
    }

    .about-image {
      position: sticky;
      top: calc(var(--nav-height) + var(--space-xl));
    }

    .image-frame {
      position: relative;
      padding: 8px;
      background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
      border-radius: var(--border-radius);
    }

    .image-placeholder {
      aspect-ratio: 1;
      background: var(--color-bg-card);
      border-radius: var(--border-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 4rem;
      color: var(--color-text-faded);
    }

    .about-intro .section-label {
      margin-bottom: var(--space-md);
    }

    .about-title {
      font-family: var(--font-display);
      font-size: clamp(2rem, 5vw, 3.5rem);
      font-weight: 800;
      margin-bottom: var(--space-xs);
      background: linear-gradient(135deg, var(--color-text) 0%, var(--color-accent) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .about-role {
      font-family: var(--font-mono);
      font-size: 0.85rem;
      color: var(--color-accent);
      letter-spacing: 0.1em;
      margin-bottom: var(--space-md);
    }

    .about-education {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      color: var(--color-text-muted);
      font-size: 0.9rem;
      margin-bottom: var(--space-xl);
    }

    .about-education i {
      color: var(--color-accent);
    }

    .about-actions {
      display: flex;
      gap: var(--space-md);
      flex-wrap: wrap;
    }

    .no-resume {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    .about-bio,
    .about-skills,
    .about-experience,
    .about-education-section {
      margin-bottom: var(--space-2xl);
    }

    .about-bio h2,
    .about-skills h2,
    .about-experience h2,
    .about-education-section h2 {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 700;
      margin-bottom: var(--space-lg);
      padding-bottom: var(--space-md);
      border-bottom: 1px solid var(--color-border);
    }

    .about-bio p {
      color: var(--color-text-muted);
      line-height: 1.8;
      margin-bottom: var(--space-md);
      font-size: 0.95rem;
    }

    .skills-detail {
      display: grid;
      gap: var(--space-xl);
    }

    .skill-group h3 {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-accent);
      margin-bottom: var(--space-md);
    }

    .skill-tags {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
    }

    .skill-tag {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      padding: 0.6rem 1rem;
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      font-size: 0.85rem;
      transition: all var(--transition-base);
    }

    .skill-tag:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
      transform: translateY(-2px);
    }

    .skill-tag i {
      color: var(--color-accent);
      font-size: 0.875rem;
    }

    /* Timeline */
    .timeline {
      position: relative;
      padding-left: var(--space-xl);
    }

    .timeline::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 2px;
      background: var(--color-border);
    }

    .timeline-item {
      position: relative;
      padding-bottom: var(--space-xl);
    }

    .timeline-marker {
      position: absolute;
      left: calc(-1 * var(--space-xl) - 5px);
      top: 0;
      width: 12px;
      height: 12px;
      background: var(--color-accent);
      border-radius: 50%;
      border: 2px solid var(--color-bg);
    }

    .timeline-period {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      letter-spacing: 0.1em;
      color: var(--color-accent);
    }

    .timeline-content h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin: var(--space-xs) 0;
    }

    .timeline-company {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      margin-bottom: var(--space-sm);
    }

    .timeline-desc {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.7;
    }

    /* Education Card */
    .education-card {
      display: flex;
      gap: var(--space-lg);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-xl);
    }

    .edu-icon {
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(200, 164, 92, 0.1);
      border-radius: var(--border-radius);
      flex-shrink: 0;
    }

    .edu-icon i {
      font-size: 1.5rem;
      color: var(--color-accent);
    }

    .edu-content h3 {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: var(--space-xs);
    }

    .edu-institution {
      color: var(--color-accent);
      font-size: 0.875rem;
      margin-bottom: var(--space-xs);
    }

    .edu-year {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--color-text-muted);
      margin-bottom: var(--space-md);
    }

    .edu-desc {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.7;
    }

    @media (max-width: 768px) {
      .about-hero {
        grid-template-columns: 1fr;
        text-align: center;
      }

      .about-image {
        position: relative;
        top: 0;
        max-width: 250px;
        margin: 0 auto;
      }

      .about-actions {
        justify-content: center;
      }

      .education-card {
        flex-direction: column;
        text-align: center;
      }

      .edu-icon {
        margin: 0 auto;
      }

      .timeline {
        padding-left: var(--space-lg);
      }

      .timeline-marker {
        left: calc(-1 * var(--space-lg) - 5px);
      }
    }
  `]
})
export class AboutComponent implements OnInit {
  resume: Resume | null = null;
  loading = false;
  downloadUrl = '';

  skillGroups = [
    {
      name: 'Languages',
      skills: [
        { name: 'PHP', icon: 'fab fa-php' },
        { name: 'JavaScript', icon: 'fab fa-js' },
        { name: 'TypeScript', icon: 'fab fa-js' },
        { name: 'Python', icon: 'fab fa-python' },
        { name: 'C#', icon: 'fab fa-csharp' },
        { name: 'HTML/CSS', icon: 'fab fa-html5' },
        { name: 'SQL', icon: 'fas fa-database' }
      ]
    },
    {
      name: 'Frameworks & Libraries',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular' },
        { name: 'React', icon: 'fab fa-react' },
        { name: 'Node.js', icon: 'fab fa-node' },
        { name: 'Laravel', icon: 'fab fa-laravel' },
        { name: '.NET', icon: 'fab fa-dot-net' }
      ]
    },
    {
      name: 'Tools & Platforms',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt' },
        { name: 'Docker', icon: 'fab fa-docker' },
        { name: 'MySQL', icon: 'fas fa-database' },
        { name: 'VS Code', icon: 'fas fa-code' },
        { name: 'Linux', icon: 'fab fa-linux' }
      ]
    }
  ];

  experiences = [
    {
      period: '2024 - Present',
      role: 'Full Stack Developer',
      company: 'Freelance',
      description: 'Developing custom web applications for clients using PHP, Angular, and MySQL. Building REST APIs, implementing authentication systems, and creating responsive user interfaces.'
    },
    {
      period: '2024 - 2024',
      role: 'Web Developer Intern',
      company: 'CodSoft Pvt. Ltd.',
      description: 'Assisted in developing and maintaining web applications. Worked on frontend components, database optimization, and API integration. Gained hands-on experience with Agile development practices.'
    },
    {
      period: '2021 - 2025',
      role: 'Student Developer',
      company: 'University Projects',
      description: 'Built various academic projects including e-commerce platforms, content management systems, and real-time chat applications. Led a team of 4 in the final year capstone project.'
    }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadResume();
  }

  loadResume() {
    this.loading = true;
    this.apiService.getResume().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.resume = response.data;
          this.downloadUrl = this.apiService.downloadResume();
        }
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
