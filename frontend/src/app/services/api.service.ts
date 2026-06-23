import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project, ProjectCreate } from '../models/project.model';
import { Skill, SkillsByCategory } from '../models/skill.model';
import { ContactMessage, ContactForm } from '../models/contact.model';
import { Resume, ResumeUploadResponse } from '../models/resume.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Change this to match your PHP backend URL
  // private baseUrl = '/api';
  private baseUrl = '/api';

  constructor(private http: HttpClient) {}

  // Projects
  getProjects(category?: string, status: string = 'active'): Observable<{success: boolean, data: Project[]}> {
    let params = new HttpParams().set('status', status);
    if (category) {
      params = params.set('category', category);
    }
    return this.http.get<{success: boolean, data: Project[]}>(`${this.baseUrl}/projects.php`, { params });
  }

  getProject(id: number): Observable<{success: boolean, data: Project}> {
    return this.http.get<{success: boolean, data: Project}>(`${this.baseUrl}/projects.php`, {
      params: new HttpParams().set('id', id.toString())
    });
  }

  createProject(project: ProjectCreate): Observable<{success: boolean, message: string, id?: number}> {
    return this.http.post<{success: boolean, message: string, id?: number}>(`${this.baseUrl}/projects.php`, project);
  }

  updateProject(id: number, project: Partial<ProjectCreate>): Observable<{success: boolean, message: string}> {
    return this.http.put<{success: boolean, message: string}>(`${this.baseUrl}/projects.php`, { ...project, id });
  }

  deleteProject(id: number): Observable<{success: boolean, message: string}> {
    return this.http.delete<{success: boolean, message: string}>(`${this.baseUrl}/projects.php`, {
      params: new HttpParams().set('id', id.toString())
    });
  }

  // Skills
  getSkills(category?: string): Observable<{success: boolean, data: SkillsByCategory | Skill[]}> {
    let params = new HttpParams();
    if (category) {
      params = params.set('category', category);
    }
    return this.http.get<{success: boolean, data: SkillsByCategory | Skill[]}>(`${this.baseUrl}/skills.php`, { params });
  }

  // Contact
  getMessages(): Observable<{success: boolean, data: ContactMessage[], unread_count: number}> {
    return this.http.get<{success: boolean, data: ContactMessage[], unread_count: number}>(`${this.baseUrl}/contact.php`);
  }

  sendMessage(message: ContactForm): Observable<{success: boolean, message: string}> {
    return this.http.post<{success: boolean, message: string}>(`${this.baseUrl}/contact.php`, message);
  }

  markAsRead(id: number): Observable<{success: boolean, message: string}> {
    return this.http.put<{success: boolean, message: string}>(`${this.baseUrl}/contact.php`, { id, is_read: 1 });
  }

  deleteMessage(id: number): Observable<{success: boolean, message: string}> {
    return this.http.delete<{success: boolean, message: string}>(`${this.baseUrl}/contact.php`, {
      params: new HttpParams().set('id', id.toString())
    });
  }

  // Resume
  getResume(): Observable<{success: boolean, data?: Resume}> {
    return this.http.get<{success: boolean, data?: Resume}>(`${this.baseUrl}/resume.php`);
  }

  uploadResume(file: File): Observable<ResumeUploadResponse> {
    const formData = new FormData();
    formData.append('resume', file);
    return this.http.post<ResumeUploadResponse>(`${this.baseUrl}/resume.php`, formData);
  }

  downloadResume(): string {
    return `${this.baseUrl}/resume.php?download=1`;
  }

  deleteResume(id: number): Observable<{success: boolean, message: string}> {
    return this.http.delete<{success: boolean, message: string}>(`${this.baseUrl}/resume.php`, {
      params: new HttpParams().set('id', id.toString())
    });
  }
}
