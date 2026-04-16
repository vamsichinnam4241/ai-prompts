import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { PromptService } from '../../services/prompt.service';

@Component({
  selector: 'app-prompt-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container">
      <a routerLink="/" class="back-link">&larr; Back to Library</a>
      
      <div class="form-card">
        <h2>Create New Prompt</h2>
        
        <form [formGroup]="promptForm" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
            <label for="title">Title</label>
            <input id="title" type="text" formControlName="title" placeholder="e.g. Cyberpunk City"
                   [class.is-invalid]="f['title'].invalid && (f['title'].dirty || f['title'].touched)">
            <div *ngIf="f['title'].invalid && (f['title'].dirty || f['title'].touched)" class="invalid-feedback">
              <div *ngIf="f['title'].errors?.['required']">Title is required.</div>
              <div *ngIf="f['title'].errors?.['minlength']">Title must be at least 3 characters.</div>
            </div>
          </div>
          
          <div class="form-group">
            <label for="content">Content</label>
            <textarea id="content" formControlName="content" rows="6" placeholder="Enter the full AI generation prompt here..."
                      [class.is-invalid]="f['content'].invalid && (f['content'].dirty || f['content'].touched)"></textarea>
            <div *ngIf="f['content'].invalid && (f['content'].dirty || f['content'].touched)" class="invalid-feedback">
              <div *ngIf="f['content'].errors?.['required']">Content is required.</div>
              <div *ngIf="f['content'].errors?.['minlength']">Content must be at least 20 characters.</div>
            </div>
          </div>

          <div class="form-group">
            <label for="complexity">Complexity (1-10)</label>
            <input id="complexity" type="number" formControlName="complexity" min="1" max="10"
                   [class.is-invalid]="f['complexity'].invalid && (f['complexity'].dirty || f['complexity'].touched)">
            <div *ngIf="f['complexity'].invalid && (f['complexity'].dirty || f['complexity'].touched)" class="invalid-feedback">
              <div *ngIf="f['complexity'].errors?.['required']">Complexity is required.</div>
              <div *ngIf="f['complexity'].errors?.['min']">Complexity must be at least 1.</div>
              <div *ngIf="f['complexity'].errors?.['max']">Complexity must be at most 10.</div>
            </div>
          </div>

          <button type="submit" [disabled]="promptForm.invalid || isSubmitting" class="submit-btn">
            {{ isSubmitting ? 'Saving...' : 'Save Prompt' }}
          </button>
          
        </form>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 600px; margin: 0 auto; padding: 2rem; font-family: 'Inter', sans-serif; }
    .back-link { color: #3498db; text-decoration: none; display: inline-block; margin-bottom: 2rem; font-weight: 500; }
    .back-link:hover { text-decoration: underline; }
    .form-card { background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #eaeaea; }
    h2 { color: #2c3e50; margin-top: 0; margin-bottom: 1.5rem; }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #34495e; font-size: 0.9rem; }
    input[type="text"], input[type="number"], textarea { width: 100%; padding: 0.75rem; border: 1px solid #ccc; border-radius: 6px; box-sizing: border-box; font-family: inherit; font-size: 1rem; transition: border-color 0.2s; }
    input:focus, textarea:focus { outline: none; border-color: #3498db; box-shadow: 0 0 0 3px rgba(52,152,219,0.2); }
    .is-invalid { border-color: #e74c3c !important; }
    .invalid-feedback { color: #e74c3c; font-size: 0.8rem; margin-top: 0.25rem; }
    .submit-btn { background: #2ecc71; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; font-weight: 600; font-size: 1rem; cursor: pointer; width: 100%; transition: background 0.2s; }
    .submit-btn:hover:not(:disabled) { background: #27ae60; }
    .submit-btn:disabled { background: #95a5a6; cursor: not-allowed; opacity: 0.7; }
  `]
})
export class PromptFormComponent {
  promptForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private promptService: PromptService,
    private router: Router
  ) {
    this.promptForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      content: ['', [Validators.required, Validators.minLength(20)]],
      complexity: [1, [Validators.required, Validators.min(1), Validators.max(10)]]
    });
  }

  get f() { return this.promptForm.controls; }

  onSubmit(): void {
    if (this.promptForm.valid) {
      this.isSubmitting = true;
      this.promptService.createPrompt(this.promptForm.value).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Error saving prompt', err);
          this.isSubmitting = false;
        }
      });
    }
  }
}
