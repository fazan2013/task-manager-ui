import { Routes } from '@angular/router';
import { TasksPage } from './features/tasks/tasks-page/tasks-page';

export const appRoutes: Routes = [
  { path: '', component: TasksPage },
  { path: '**', redirectTo: '' }
];
