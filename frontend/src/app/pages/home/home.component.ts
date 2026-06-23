import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <div class="code-rain">
          <div class="code-column" *ngFor="let col of codeColumns; let i = index" [style.animationDelay]="col.delay + 's'" [style.left]="col.left + '%'">
            <span *ngFor="let char of col.chars">{{char}}</span>
          </div>
        </div>
        <div class="hero-overlay"></div>
      </div>

      <div class="hero-content">
        <div class="hero-label">Full Stack Developer</div>
        <h1 class="hero-title">
          <span class="title-line">{{ typedText }}</span>
          <span class="cursor" [class.blinking]="showCursor">|</span>
        </h1>
        <p class="hero-subtitle">
          Bachelor of Engineering in Information Technology.
          Passionate about building scalable web applications and solving complex problems through code.
        </p>
        <div class="hero-cta">
          <a routerLink="/projects" class="btn btn-primary">
            <i class="fas fa-code"></i> View My Work
          </a>
          <a routerLink="/contact" class="btn">
            <i class="fas fa-paper-plane"></i> Get In Touch
          </a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-value">5+</span>
            <span class="stat-label">Years Coding</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">20+</span>
            <span class="stat-label">Projects</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">30+</span>
            <span class="stat-label">Technologies</span>
          </div>
        </div>
      </div>

      <div class="scroll-indicator">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- Featured Projects Preview -->
    <section class="featured-section section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-label">Featured Work</div>
          <h2 class="section-title">Recent Projects</h2>
          <p class="section-desc">A selection of my recent work across web development, APIs, and tools.</p>
        </div>

        <div class="featured-grid">
          <div class="featured-card" *ngFor="let project of featuredProjects; let i = index" [style.animationDelay]="i * 0.15 + 's'">
            <div class="card-icon">
              <i [class]="project.icon"></i>
            </div>
            <div class="card-content">
              <span class="card-category">{{project.category}}</span>
              <h3>{{project.title}}</h3>
              <p>{{project.description}}</p>
              <div class="card-tech">
                <span *ngFor="let tech of project.tech">{{tech}}</span>
              </div>
            </div>
            <div class="card-arrow">
              <i class="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <a routerLink="/projects" class="btn">
            View All Projects <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>

    <!-- Skills Preview -->
    <section class="skills-section section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-label">My Expertise</div>
          <h2 class="section-title">Tech Stack</h2>
          <p class="section-desc">Technologies and tools I work with daily.</p>
        </div>

        <div class="skills-grid">
          <div class="skill-category" *ngFor="let cat of skillCategories">
            <h3>{{cat.name}}</h3>
            <div class="skill-items">
              <div class="skill-item" *ngFor="let skill of cat.skills">
                <i [class]="skill.icon"></i>
                <span>{{skill.name}}</span>
                <div class="skill-bar">
                  <div class="skill-progress" [style.width.%]="skill.level"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container text-center">
        <h2>Let's Build Something Amazing</h2>
        <p>Have a project in mind? Let's discuss how I can help bring your ideas to life.</p>
        <div class="cta-buttons">
          <a routerLink="/contact" class="btn btn-primary">
            <i class="fas fa-rocket"></i> Start a Project
          </a>
          <a routerLink="/about" class="btn">
            <i class="fas fa-user"></i> More About Me
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero Section */
    .hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      padding: var(--space-xl);
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
    }

    .code-rain {
      position: absolute;
      inset: 0;
      overflow: hidden;
      opacity: 0.08;
    }

    .code-column {
      position: absolute;
      top: -100%;
      font-family: var(--font-mono);
      font-size: 14px;
      color: var(--color-accent);
      animation: codeRain 15s linear infinite;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .code-column span {
      display: block;
    }

    @keyframes codeRain {
      0% { transform: translateY(0); }
      100% { transform: translateY(200vh); }
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, transparent 0%, var(--color-bg) 70%);
    }

    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      max-width: 900px;
    }

    .hero-label {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      font-weight: 500;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--color-accent);
      margin-bottom: var(--space-lg);
      opacity: 0;
      animation: fadeIn 0.8s ease 0.3s forwards;
    }

    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(2.5rem, 8vw, 6rem);
      font-weight: 900;
      line-height: 1.1;
      margin-bottom: var(--space-lg);
      min-height: 1.2em;
    }

    .title-line {
      background: linear-gradient(135deg, #ffffff 0%, var(--color-accent) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .cursor {
      color: var(--color-accent);
      font-weight: 300;
    }

    .cursor.blinking {
      animation: blink 1s step-end infinite;
    }

    .hero-subtitle {
      font-size: 1.1rem;
      color: var(--color-text-muted);
      max-width: 600px;
      margin: 0 auto var(--space-xl);
      line-height: 1.8;
      opacity: 0;
      animation: fadeIn 0.8s ease 0.8s forwards;
    }

    .hero-cta {
      display: flex;
      gap: var(--space-md);
      justify-content: center;
      margin-bottom: var(--space-2xl);
      opacity: 0;
      animation: fadeIn 0.8s ease 1.2s forwards;
    }

    .hero-stats {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xl);
      opacity: 0;
      animation: fadeIn 0.8s ease 1.6s forwards;
    }

    .stat {
      text-align: center;
    }

    .stat-value {
      display: block;
      font-family: var(--font-display);
      font-size: 2rem;
      font-weight: 800;
      color: var(--color-accent);
    }

    .stat-label {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-text-muted);
    }

    .stat-divider {
      width: 1px;
      height: 40px;
      background: var(--color-border);
    }

    .scroll-indicator {
      position: absolute;
      bottom: var(--space-xl);
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-sm);
      opacity: 0;
      animation: fadeIn 0.8s ease 2s forwards;
    }

    .scroll-indicator span {
      font-family: var(--font-mono);
      font-size: 0.6rem;
      letter-spacing: 0.3em;
      text-transform: uppercase;
      color: var(--color-text-faded);
    }

    .scroll-line {
      width: 1px;
      height: 60px;
      background: linear-gradient(to bottom, var(--color-accent), transparent);
      animation: pulse 2s ease infinite;
    }

    /* Featured Section */
    .featured-section {
      background: var(--color-bg-secondary);
    }

    .section-desc {
      color: var(--color-text-muted);
      max-width: 600px;
      margin: var(--space-md) auto 0;
    }

    .featured-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: var(--space-lg);
    }

    .featured-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-xl);
      position: relative;
      overflow: hidden;
      transition: all var(--transition-base);
      cursor: pointer;
      opacity: 0;
      animation: fadeIn 0.6s ease forwards;
    }

    .featured-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 3px;
      height: 0;
      background: var(--color-accent);
      transition: height var(--transition-slow);
    }

    .featured-card:hover {
      border-color: var(--color-border-hover);
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }

    .featured-card:hover::before {
      height: 100%;
    }

    .card-icon {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(200, 164, 92, 0.1);
      border-radius: var(--border-radius);
      margin-bottom: var(--space-lg);
    }

    .card-icon i {
      font-size: 1.25rem;
      color: var(--color-accent);
    }

    .card-category {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-accent);
    }

    .card-content h3 {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      margin: var(--space-sm) 0;
    }

    .card-content p {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.7;
      margin-bottom: var(--space-lg);
    }

    .card-tech {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
    }

    .card-tech span {
      font-family: var(--font-mono);
      font-size: 0.6rem;
      padding: 0.35rem 0.6rem;
      background: var(--color-bg-secondary);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
      color: var(--color-text-muted);
    }

    .card-arrow {
      position: absolute;
      bottom: var(--space-xl);
      right: var(--space-xl);
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      color: var(--color-text-muted);
      transition: all var(--transition-base);
    }

    .featured-card:hover .card-arrow {
      border-color: var(--color-accent);
      color: var(--color-accent);
      transform: translateX(4px);
    }

    /* Skills Section */
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: var(--space-xl);
    }

    .skill-category h3 {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-accent);
      margin-bottom: var(--space-lg);
      padding-bottom: var(--space-md);
      border-bottom: 1px solid var(--color-border);
    }

    .skill-item {
      display: grid;
      grid-template-columns: 24px 1fr 60px;
      align-items: center;
      gap: var(--space-md);
      padding: var(--space-md) 0;
      border-bottom: 1px solid var(--color-border);
    }

    .skill-item:last-child {
      border-bottom: none;
    }

    .skill-item i {
      color: var(--color-accent);
      font-size: 0.875rem;
    }

    .skill-item span {
      font-size: 0.875rem;
      font-weight: 500;
    }

    .skill-bar {
      height: 4px;
      background: var(--color-bg-secondary);
      border-radius: 2px;
      overflow: hidden;
    }

    .skill-progress {
      height: 100%;
      background: linear-gradient(90deg, var(--color-accent), var(--color-accent-hover));
      border-radius: 2px;
      transition: width 1s ease;
    }

    /* CTA Section */
    .cta-section {
      padding: var(--space-2xl) 0;
      background: linear-gradient(135deg, var(--color-bg-secondary) 0%, var(--color-bg-card) 100%);
      border-top: 1px solid var(--color-border);
      border-bottom: 1px solid var(--color-border);
    }

    .cta-section h2 {
      font-family: var(--font-display);
      font-size: clamp(1.75rem, 4vw, 2.5rem);
      font-weight: 800;
      margin-bottom: var(--space-md);
    }

    .cta-section p {
      color: var(--color-text-muted);
      max-width: 500px;
      margin: 0 auto var(--space-xl);
    }

    .cta-buttons {
      display: flex;
      gap: var(--space-md);
      justify-content: center;
    }

    @media (max-width: 768px) {
      .hero-stats {
        gap: var(--space-lg);
      }

      .stat-value {
        font-size: 1.5rem;
      }

      .hero-cta,
      .cta-buttons {
        flex-direction: column;
        align-items: center;
      }

      .hero {
        padding: var(--space-lg);
      }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  typedText = '';
  showCursor = true;
  private fullText = 'Umar Shaikh';
  private typingIndex = 0;
  private typingInterval: any;
  private codeChars = '01ABCDEF<>{}[];:/=+-*?!@#$%^&';

  codeColumns: { chars: string[], delay: number, left: number }[] = [];

  featuredProjects = [
    {
      icon: 'fas fa-heart',
      category: 'Dating App',
      title: 'Flandell - A Dating App for the Modern Era',
      description: 'A full-stack dating application with user profiles, matching algorithm, chat functionality, and location-based services.',
      tech: ['.NET', 'Angular', 'MSSQL', 'Azure']
    },
    {
      icon: 'fas fa-tasks',
      category: 'Productivity',
      title: 'Employee Management System',
      description: 'A comprehensive employee management system with attendance tracking, performance reviews, and payroll integration.',
      tech: ['.NET', 'Angular', 'MSSQL']
    },
    {
      icon: 'fas fa-truck',
      category: 'CRM',
      title: 'Logistics CRM - Streamlining Supply Chain Management',
      description: 'A customer relationship management system tailored for logistics companies, featuring client management, shipment tracking, invoicing, and analytics dashboard.',
      tech: ['PHP', 'Laravel', 'Angular', 'MySQL', 'Chart.js']
    },
    {
      icon: 'fas fa-chart-line',
      category: 'Finance Tracker',
      title: 'Finance Tracker - Personal Budgeting and Expense Management',
      description: 'A personal finance tracker app for managing budgets, expenses, and financial goals.',
      tech: ['.NET MVC', 'Razor', 'MSSQL', 'Bootstrap']
    }
  ];

  skillCategories = [
    {
      name: 'Languages',
      skills: [
        { name: 'PHP', icon: 'fab fa-php', level: 90 },
        { name: 'JavaScript', icon: 'fab fa-js', level: 85 },
        { name: 'TypeScript', icon: 'fab fa-js', level: 80 },
        { name: 'Python', icon: 'fab fa-python', level: 75 },
       
        { name: 'C#', icon: 'fab fa-csharp', level: 90 },
        { name: 'SQL', icon: 'fas fa-database', level: 85 }
      ]
    },
    {
      name: 'Frameworks',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular', level: 85 },
        { name: 'React', icon: 'fab fa-react', level: 75 },
        { name: '.NET', icon: 'fab fa-node', level: 80 },
        { name: 'Laravel', icon: 'fab fa-laravel', level: 85 }
      ]
    },
    {
      name: 'Tools',
      skills: [
        { name: 'Git', icon: 'fab fa-git-alt', level: 90 },
        { name: 'Docker', icon: 'fab fa-docker', level: 70 },
        { name: 'MySQL', icon: 'fas fa-database', level: 85 },
        { name: 'MSSQL', icon: 'fas fa-database', level: 85 },
        { name: 'Linux', icon: 'fab fa-linux', level: 80 }
      ]
    }
  ];

  constructor() {}

  ngOnInit() {
    this.startTyping();
    this.generateCodeRain();
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  private startTyping() {
    this.typingInterval = setInterval(() => {
      if (this.typingIndex < this.fullText.length) {
        this.typedText += this.fullText[this.typingIndex];
        this.typingIndex++;
      } else {
        clearInterval(this.typingInterval);
        setTimeout(() => {
          this.showCursor = false;
        }, 2000);
      }
    }, 150);
  }

  private generateCodeRain() {
    for (let i = 0; i < 20; i++) {
      const chars = [];
      const length = Math.floor(Math.random() * 15) + 10;
      for (let j = 0; j < length; j++) {
        chars.push(this.codeChars[Math.floor(Math.random() * this.codeChars.length)]);
      }
      this.codeColumns.push({
        chars,
        delay: Math.random() * 10,
        left: Math.random() * 100
      });
    }
  }
}
