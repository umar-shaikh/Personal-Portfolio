import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { ContactMessage } from '../../models/contact.model';
import { Project } from '../../models/project.model';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="admin-page section">
      <div class="container">
        <div class="admin-header">
          <div>
            <div class="section-label">Admin Dashboard</div>
            <h1 class="admin-title">Welcome, {{username}}</h1>
          </div>
          <button class="btn btn-sm" (click)="logout()">
            <i class="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>

        <!-- Stats Cards -->
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon messages">
              <i class="fas fa-envelope"></i>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{messages.length}}</span>
              <span class="stat-label">Messages</span>
            </div>
            <span class="stat-badge" *ngIf="unreadCount > 0">{{unreadCount}} new</span>
          </div>
          <div class="stat-card">
            <div class="stat-icon projects">
              <i class="fas fa-code"></i>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{projects.length}}</span>
              <span class="stat-label">Projects</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon resume" [class.uploaded]="resume">
              <i [class]="resume ? 'fas fa-file-alt' : 'fas fa-upload'"></i>
            </div>
            <div class="stat-info">
              <span class="stat-value">{{resume ? 'Uploaded' : 'None'}}</span>
              <span class="stat-label">Resume</span>
            </div>
          </div>
        </div>

        <!-- Resume Upload Section -->
        <div class="admin-section">
          <h2><i class="fas fa-file-alt"></i> Resume Management</h2>
          <div class="resume-area">
            <div class="current-resume" *ngIf="resume">
              <div class="resume-info">
                <i class="fas fa-file-pdf"></i>
                <div>
                  <p class="resume-name">{{resume.file_name}}</p>
                  <p class="resume-meta">{{resume.file_size_formatted}} | Uploaded {{resume.uploaded_at | date}}</p>
                </div>
              </div>
              <div class="resume-actions">
                <a [href]="downloadUrl" class="btn btn-sm">
                  <i class="fas fa-download"></i> Download
                </a>
                <button class="btn btn-sm btn-danger" (click)="deleteResume()">
                  <i class="fas fa-trash"></i> Delete
                </button>
              </div>
            </div>

            <div class="upload-zone"
                 [class.dragover]="isDragOver"
                 (dragover)="onDragOver($event)"
                 (dragleave)="onDragLeave($event)"
                 (drop)="onDrop($event)">
              <input
                type="file"
                #fileInput
                accept=".pdf,.doc,.docx"
                (change)="onFileSelected($event)"
                style="display: none">
              <i class="fas fa-cloud-upload-alt"></i>
              <p>Drag & drop your resume here, or <a (click)="fileInput.click()">browse</a></p>
              <span class="upload-hint">PDF, DOC, or DOCX (max 10MB)</span>
              <span class="upload-progress" *ngIf="uploading">
                <i class="fas fa-spinner fa-spin"></i> Uploading...
              </span>
            </div>
          </div>
        </div>

        <!-- Contact Messages Section -->
        <div class="admin-section">
          <h2>
            <i class="fas fa-envelope"></i> Contact Messages
            <span class="badge badge-active" *ngIf="unreadCount > 0">{{unreadCount}} unread</span>
          </h2>

          <div class="messages-list" *ngIf="messages.length > 0">
            <div class="message-item" *ngFor="let msg of messages" [class.unread]="!msg.is_read">
              <div class="message-status">
                <i class="fas fa-circle" *ngIf="!msg.is_read"></i>
              </div>
              <div class="message-content">
                <div class="message-header">
                  <span class="message-name">{{msg.name}}</span>
                  <span class="message-email">&lt;{{msg.email}}&gt;</span>
                  <span class="message-date">{{msg.created_at | date:'medium'}}</span>
                </div>
                <div class="message-subject">{{msg.subject}}</div>
                <p class="message-body">{{msg.message}}</p>
              </div>
              <div class="message-actions">
                <button class="btn-icon" (click)="markAsRead(msg.id)" *ngIf="!msg.is_read" title="Mark as read">
                  <i class="fas fa-check"></i>
                </button>
                <button class="btn-icon btn-danger" (click)="deleteMessage(msg.id)" title="Delete">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>

          <div class="empty-state" *ngIf="messages.length === 0">
            <i class="fas fa-inbox"></i>
            <p>No messages yet</p>
          </div>
        </div>

        <!-- Projects Section -->
        <div class="admin-section">
          <h2><i class="fas fa-code"></i> Projects</h2>
          <div class="projects-table-wrapper">
            <table class="projects-table" *ngIf="projects.length > 0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Tech Stack</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let project of projects">
                  <td class="mono">#{{project.id}}</td>
                  <td>{{project.title}}</td>
                  <td><span class="category-tag">{{project.category}}</span></td>
                  <td class="tech-cell">{{project.tech_stack}}</td>
                  <td>
                    <span class="badge" [class.badge-active]="project.status === 'active'" [class.badge-archived]="project.status === 'archived'">
                      {{project.status}}
                    </span>
                  </td>
                  <td>
                    <div class="table-actions">
                      <a [href]="project.github_url" target="_blank" class="btn-icon" *ngIf="project.github_url" title="GitHub">
                        <i class="fab fa-github"></i>
                      </a>
                      <button class="btn-icon btn-danger" (click)="deleteProject(project.id)" title="Delete">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="empty-state" *ngIf="projects.length === 0">
            <i class="fas fa-folder-open"></i>
            <p>No projects found</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .admin-page {
      padding-top: calc(var(--nav-height) + var(--space-lg));
      min-height: 100vh;
    }

    .admin-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--space-xl);
      padding-bottom: var(--space-lg);
      border-bottom: 1px solid var(--color-border);
    }

    .admin-title {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 700;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--space-lg);
      margin-bottom: var(--space-xl);
    }

    .stat-card {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-lg);
      display: flex;
      align-items: center;
      gap: var(--space-md);
      position: relative;
    }

    .stat-icon {
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--border-radius);
      font-size: 1.25rem;
    }

    .stat-icon.messages {
      background: rgba(96, 165, 250, 0.1);
      color: #60a5fa;
    }

    .stat-icon.projects {
      background: rgba(74, 222, 128, 0.1);
      color: #4ade80;
    }

    .stat-icon.resume {
      background: rgba(251, 191, 36, 0.1);
      color: #fbbf24;
    }

    .stat-icon.resume.uploaded {
      background: rgba(74, 222, 128, 0.1);
      color: #4ade80;
    }

    .stat-info {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-family: var(--font-mono);
      font-size: 1.25rem;
      font-weight: 700;
    }

    .stat-label {
      font-size: 0.75rem;
      color: var(--color-text-muted);
    }

    .stat-badge {
      position: absolute;
      top: var(--space-md);
      right: var(--space-md);
      font-family: var(--font-mono);
      font-size: 0.6rem;
      padding: 0.25rem 0.5rem;
      background: rgba(248, 113, 113, 0.15);
      color: var(--color-error);
      border-radius: var(--border-radius-sm);
    }

    /* Admin Sections */
    .admin-section {
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-xl);
      margin-bottom: var(--space-xl);
    }

    .admin-section h2 {
      font-family: var(--font-display);
      font-size: 1.25rem;
      font-weight: 700;
      margin-bottom: var(--space-lg);
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }

    .admin-section h2 i {
      color: var(--color-accent);
    }

    /* Resume Area */
    .current-resume {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--space-lg);
      background: var(--color-bg-secondary);
      border-radius: var(--border-radius);
      margin-bottom: var(--space-lg);
    }

    .resume-info {
      display: flex;
      align-items: center;
      gap: var(--space-md);
    }

    .resume-info i {
      font-size: 2rem;
      color: var(--color-accent);
    }

    .resume-name {
      font-weight: 600;
    }

    .resume-meta {
      font-size: 0.75rem;
      color: var(--color-text-muted);
    }

    .resume-actions {
      display: flex;
      gap: var(--space-sm);
    }

    .upload-zone {
      border: 2px dashed var(--color-border);
      border-radius: var(--border-radius);
      padding: var(--space-2xl);
      text-align: center;
      transition: all var(--transition-base);
      cursor: pointer;
    }

    .upload-zone:hover,
    .upload-zone.dragover {
      border-color: var(--color-accent);
      background: rgba(200, 164, 92, 0.05);
    }

    .upload-zone i {
      font-size: 2.5rem;
      color: var(--color-accent);
      margin-bottom: var(--space-md);
    }

    .upload-zone p {
      margin-bottom: var(--space-sm);
    }

    .upload-zone a {
      color: var(--color-accent);
      cursor: pointer;
    }

    .upload-hint {
      display: block;
      font-size: 0.75rem;
      color: var(--color-text-faded);
    }

    .upload-progress {
      display: block;
      margin-top: var(--space-md);
      color: var(--color-accent);
    }

    /* Messages */
    .messages-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }

    .message-item {
      display: flex;
      gap: var(--space-md);
      padding: var(--space-lg);
      background: var(--color-bg-secondary);
      border-radius: var(--border-radius);
      border-left: 3px solid transparent;
      transition: all var(--transition-base);
    }

    .message-item.unread {
      border-left-color: var(--color-accent);
      background: rgba(200, 164, 92, 0.05);
    }

    .message-status {
      width: 12px;
      flex-shrink: 0;
    }

    .message-status i {
      font-size: 0.5rem;
      color: var(--color-accent);
    }

    .message-content {
      flex: 1;
      min-width: 0;
    }

    .message-header {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      flex-wrap: wrap;
      margin-bottom: var(--space-xs);
    }

    .message-name {
      font-weight: 600;
    }

    .message-email {
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }

    .message-date {
      font-family: var(--font-mono);
      font-size: 0.7rem;
      color: var(--color-text-faded);
      margin-left: auto;
    }

    .message-subject {
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--color-accent);
      margin-bottom: var(--space-xs);
    }

    .message-body {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      line-height: 1.6;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }

    .message-actions {
      display: flex;
      gap: var(--space-sm);
      flex-shrink: 0;
    }

    /* Projects Table */
    .projects-table-wrapper {
      overflow-x: auto;
    }

    .projects-table {
      width: 100%;
      border-collapse: collapse;
    }

    .projects-table th {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--color-text-muted);
      text-align: left;
      padding: var(--space-md);
      border-bottom: 1px solid var(--color-border);
    }

    .projects-table td {
      padding: var(--space-md);
      border-bottom: 1px solid var(--color-border);
      font-size: 0.875rem;
    }

    .projects-table tr:hover td {
      background: var(--color-bg-secondary);
    }

    .mono {
      font-family: var(--font-mono);
      color: var(--color-text-muted);
    }

    .category-tag {
      font-family: var(--font-mono);
      font-size: 0.65rem;
      padding: 0.25rem 0.5rem;
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
    }

    .tech-cell {
      max-width: 200px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--color-text-muted);
      font-size: 0.8rem;
    }

    .table-actions {
      display: flex;
      gap: var(--space-sm);
    }

    /* Buttons */
    .btn-icon {
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-sm);
      color: var(--color-text-muted);
      cursor: pointer;
      transition: all var(--transition-fast);
    }

    .btn-icon:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }

    .btn-icon.btn-danger:hover {
      border-color: var(--color-error);
      color: var(--color-error);
    }

    .btn-danger {
      border-color: var(--color-error);
      color: var(--color-error);
    }

    .btn-danger:hover {
      background: rgba(248, 113, 113, 0.1);
    }

    /* Empty State */
    .empty-state {
      text-align: center;
      padding: var(--space-xl);
      color: var(--color-text-muted);
    }

    .empty-state i {
      font-size: 2.5rem;
      margin-bottom: var(--space-md);
      color: var(--color-text-faded);
    }

    @media (max-width: 768px) {
      .admin-header {
        flex-direction: column;
        gap: var(--space-md);
        text-align: center;
      }

      .current-resume {
        flex-direction: column;
        gap: var(--space-md);
        text-align: center;
      }

      .message-item {
        flex-direction: column;
      }

      .message-date {
        margin-left: 0;
      }
    }
  `]
})
export class AdminComponent implements OnInit {
  username = '';
  messages: ContactMessage[] = [];
  projects: Project[] = [];
  resume: Resume | null = null;
  unreadCount = 0;
  uploading = false;
  isDragOver = false;
  downloadUrl = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.username = user.username;
      }
    });

    this.loadMessages();
    this.loadProjects();
    this.loadResume();
  }

  loadMessages() {
    this.apiService.getMessages().subscribe({
      next: (response) => {
        if (response.success) {
          this.messages = response.data;
          this.unreadCount = response.unread_count;
        }
      },
      error: (err) => console.error('Error loading messages:', err)
    });
  }

  loadProjects() {
    this.apiService.getProjects('', '').subscribe({
      next: (response) => {
        if (response.success) {
          this.projects = response.data;
        }
      },
      error: (err) => console.error('Error loading projects:', err)
    });
  }

  loadResume() {
    this.apiService.getResume().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.resume = response.data;
          this.downloadUrl = this.apiService.downloadResume();
        }
      },
      error: (err) => console.error('Error loading resume:', err)
    });
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.uploadFile(files[0]);
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.uploadFile(input.files[0]);
    }
  }

  uploadFile(file: File) {
    this.uploading = true;
    this.apiService.uploadResume(file).subscribe({
      next: (response) => {
        this.uploading = false;
        if (response.success) {
          this.loadResume();
        }
      },
      error: (err) => {
        this.uploading = false;
        console.error('Error uploading resume:', err);
      }
    });
  }

  deleteResume() {
    if (!this.resume) return;
    if (confirm('Are you sure you want to delete the resume?')) {
      this.apiService.deleteResume(this.resume.id).subscribe({
        next: () => {
          this.resume = null;
          this.downloadUrl = '';
        },
        error: (err) => console.error('Error deleting resume:', err)
      });
    }
  }

  markAsRead(id: number) {
    this.apiService.markAsRead(id).subscribe({
      next: () => this.loadMessages(),
      error: (err) => console.error('Error marking as read:', err)
    });
  }

  deleteMessage(id: number) {
    if (confirm('Are you sure you want to delete this message?')) {
      this.apiService.deleteMessage(id).subscribe({
        next: () => this.loadMessages(),
        error: (err) => console.error('Error deleting message:', err)
      });
    }
  }

  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.apiService.deleteProject(id).subscribe({
        next: () => this.loadProjects(),
        error: (err) => console.error('Error deleting project:', err)
      });
    }
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
