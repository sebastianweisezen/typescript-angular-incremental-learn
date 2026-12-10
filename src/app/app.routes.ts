import { Routes } from '@angular/router';
import { AboutPage } from './about-page';
import { TodoListPage } from './todo-list-page';

export const routes: Routes = [
  { path: '', component: TodoListPage },
  { path: 'about', component: AboutPage },
];
