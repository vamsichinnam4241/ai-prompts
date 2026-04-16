import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PromptService, Prompt } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" *ngIf="prompt">
      <a routerLink="/" class="back-link">&larr; Back to Library</a>
      
      <div class="detail-card">
        <header class="detail-header">
          <h1>{{ prompt.title }}</h1>
          <div class="meta-info">
            <span class="badge complexity">Level {{ prompt.complexity }}</span>
            <span class="badge views">👁 {{ prompt.view_count || 1 }} views</span>
            <span class="date">{{ prompt.created_at | date:'medium' }}</span>
          </div>
        </header>

        <div class="content-section">
          <h3>Prompt Content</h3>
          <div class="content">
            {{ prompt.content }}
          </div>
        </div>
      </div>
    </div>
    
    <div class="container loading" *ngIf="!prompt && !error">
      <p>Loading prompt details...</p>
    </div>

    <div class="container error" *ngIf="error">
      <p>{{ error }}</p>
      <a routerLink="/" class="back-link">Return to Library</a>
    </div>
  `,
  styles: [`
    .container { max-width: 800px; margin: 0 auto; padding: 2rem; font-family: 'Inter', sans-serif; }
    .back-link { color: #3498db; text-decoration: none; display: inline-block; margin-bottom: 2rem; font-weight: 500; }
    .back-link:hover { text-decoration: underline; }
    .detail-card { background: white; border-radius: 12px; padding: 2.5rem; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #eaeaea; }
    .detail-header { margin-bottom: 2rem; border-bottom: 1px solid #eee; padding-bottom: 1.5rem; }
    h1 { color: #2c3e50; font-size: 2.5rem; margin: 0 0 1rem 0; }
    .meta-info { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
    .badge { padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.85rem; font-weight: 600; }
    .complexity { background: #f39c12; color: white; }
    .views { background: #9b59b6; color: white; }
    .date { color: #7f8c8d; font-size: 0.9rem; }
    h3 { color: #34495e; margin: 0 0 1rem 0; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; }
    .content { background: #f8f9fa; padding: 1.5rem; border-radius: 8px; font-family: 'Consolas', 'Monaco', monospace; line-height: 1.6; color: #333; white-space: pre-wrap; word-break: break-word; border-left: 4px solid #3498db; }
    .loading, .error { text-align: center; padding: 4rem; color: #7f8c8d; }
    .error { color: #e74c3c; }
  `]
})
export class PromptDetailComponent implements OnInit {
  prompt: Prompt | null = null;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private promptService: PromptService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.promptService.getPrompt(id).subscribe({
        next: (data) => {
          this.prompt = data;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.error = "Could not load prompt details.";
          this.cdr.detectChanges();
        }
      });
    }
  }
}
