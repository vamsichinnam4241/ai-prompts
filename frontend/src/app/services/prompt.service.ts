import { Injectable, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Prompt {
  id: string;
  title: string;
  content: string;
  complexity: number;
  created_at: string;
  view_count?: number;
}

@Injectable({
  providedIn: 'root'
})
export class PromptService {
  // We use the local backend in dev mode, and switch to your production server when deployed
  private apiUrl = isDevMode() 
    ? 'http://localhost:8000/prompts/' 
    : 'https://INSERT_YOUR_PRODUCTION_BACKEND_URL_HERE.up.railway.app/prompts/';

  constructor(private http: HttpClient) { }

  getPrompts(): Observable<Prompt[]> {
    return this.http.get<Prompt[]>(this.apiUrl);
  }

  getPrompt(id: string): Observable<Prompt> {
    return this.http.get<Prompt>(`${this.apiUrl}${id}/`);
  }

  createPrompt(prompt: Partial<Prompt>): Observable<Prompt> {
    return this.http.post<Prompt>(this.apiUrl, prompt);
  }
}
