import { Routes } from '@angular/router';
import { TodoDetailPage } from './todo-detail-page';
import { TodoListPage } from './todo-list-page';

export const routes: Routes = [
  { path: '', component: TodoListPage },
  { path: 'about', loadComponent: () => import('./about-page').then((m) => m.AboutPage) },
  { path: 'todos/:id', component: TodoDetailPage },
  { path: '**', redirectTo: '' },
];
