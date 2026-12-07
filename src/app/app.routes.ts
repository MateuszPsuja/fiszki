import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  {
    path: 'users',
    loadComponent: () => import('./features/user-select/user-select.component'),
  },
  {
    path: 'profile/:userId',
    loadComponent: () => import('./features/profile-edit/profile-edit.component'),
  },
  {
    path: 'subjects/:userId',
    loadComponent: () => import('./features/subject-select/subject-select.component'),
  },
  {
    path: 'deck/:userId/:subjectId',
    loadComponent: () => import('./features/deck-select/deck-select.component'),
  },
  {
    path: 'quiz/:userId/:subjectId',
    loadComponent: () => import('./features/quiz/quiz.component'),
  },
  {
    path: 'summary/:userId/:subjectId',
    loadComponent: () => import('./features/summary/summary.component'),
  },
  {
    path: 'leaderboard',
    loadComponent: () => import('./features/leaderboard/leaderboard.component'),
  },
];
