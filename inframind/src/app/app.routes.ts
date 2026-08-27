import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'about',
    loadComponent: () => import('@features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'solutions',
    loadComponent: () => import('@features/solutions/solutions.component').then((m) => m.SolutionsComponent),
  },
  {
    path: 'solutions/:slug',
    loadComponent: () =>
      import('@features/solution-detail/solution-detail.component').then((m) => m.SolutionDetailComponent),
  },
  {
    path: 'industries',
    loadComponent: () => import('@features/industries/industries.component').then((m) => m.IndustriesComponent),
  },
  {
    path: 'brands',
    loadComponent: () => import('@features/brands/brands.component').then((m) => m.BrandsComponent),
  },
  {
    path: 'brands/:slug',
    loadComponent: () =>
      import('@features/brand-detail/brand-detail.component').then((m) => m.BrandDetailComponent),
  },
  {
    path: 'services',
    loadComponent: () => import('@features/services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'partner',
    redirectTo: 'contact',
    pathMatch: 'full',
  },
  {
    path: 'contact',
    loadComponent: () => import('@features/contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('@features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
