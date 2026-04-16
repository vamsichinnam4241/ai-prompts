import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PromptService, Prompt } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <header>
        <h1>AI Prompts Library</h1>
        <a routerLink="/prompts/new" class="btn btn-primary">+ New Prompt</a>
      </header>

      <div class="prompt-grid">
        <div *ngFor="let prompt of prompts" class="card">
          <h2>{{ prompt.title }}</h2>
          <div class="badges">
            <span class="badge complexity">Level {{ prompt.complexity }}</span>
          </div>
          <p class="date">Added: {{ prompt.created_at | date }}</p>
          <a [routerLink]="['/prompts', prompt.id]" class="btn btn-outline">View Details</a>
        </div>
      </div>
      
      <div *ngIf="prompts.length === 0" class="empty-state">
        <p>No prompts found. Add your first prompt!</p>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
    header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    h1 { color: #2c3e50; font-family: 'Inter', sans-serif; }
    .btn { padding: 0.5rem 1rem; border-radius: 6px; text-decoration: none; font-weight: 500; cursor: pointer; display: inline-block; }
    .btn-primary { background: #3498db; color: white; border: none; }
    .btn-primary:hover { background: #2980b9; }
    .btn-outline { background: transparent; color: #3498db; border: 1px solid #3498db; margin-top: 1rem; }
    .btn-outline:hover { background: #3498db; color: white; }
    .prompt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
    .card { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.05); transition: transform 0.2s; border: 1px solid #eee; }
    .card:hover { transform: translateY(-4px); box-shadow: 0 10px 15px rgba(0,0,0,0.1); }
    .card h2 { margin: 0 0 0.5rem 0; font-size: 1.25rem; color: #333; }
    .badge { display: inline-block; padding: 0.25rem 0.5rem; border-radius: 999px; font-size: 0.75rem; font-weight: 600; }
    .complexity { background: #f39c12; color: white; }
    .date { color: #7f8c8d; font-size: 0.875rem; margin-top: 0.5rem; margin-bottom: 0; }
    .empty-state { text-align: center; padding: 3rem; color: #7f8c8d; background: #f9f9f9; border-radius: 12px; border: 1px dashed #ccc; }
  `]
})
export class PromptListComponent implements OnInit {
  prompts: Prompt[] = [];

  constructor(
    private promptService: PromptService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.promptService.getPrompts().subscribe({
      next: (data) => {
        this.prompts = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error fetching prompts', err)
    });
  }
}
