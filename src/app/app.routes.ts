import { Routes } from '@angular/router';
import { Test1Component } from './test1/component';

export const routes: Routes = [
  { path: '', pathMatch: 'full',children:[] },
  { path: 'test1', component: Test1Component },
];
