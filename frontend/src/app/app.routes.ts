import { Routes } from '@angular/router';
import { PromptListComponent } from './components/prompt-list/prompt-list.component';
import { PromptFormComponent } from './components/prompt-form/prompt-form.component';
import { PromptDetailComponent } from './components/prompt-detail/prompt-detail.component';

export const routes: Routes = [
  { path: '', component: PromptListComponent },
  { path: 'prompts/new', component: PromptFormComponent },
  { path: 'prompts/:id', component: PromptDetailComponent },
  { path: '**', redirectTo: '' }
];
