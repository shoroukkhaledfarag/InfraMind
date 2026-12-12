import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'about',
    data: { seo: { titleKey: 'about.hero.title', descriptionKey: 'about.hero.subtitle' } },
    loadComponent: () => import('@features/about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'solutions',
    data: { seo: { titleKey: 'solutions.hero.title', descriptionKey: 'solutions.hero.subtitle' } },
    loadComponent: () => import('@features/solutions/solutions.component').then((m) => m.SolutionsComponent),
  },
  {
    path: 'solutions/:slug',
    loadComponent: () =>
      import('@features/solution-detail/solution-detail.component').then((m) => m.SolutionDetailComponent),
  },
  {
    path: 'industries',
    data: { seo: { titleKey: 'industries.hero.title', descriptionKey: 'industries.hero.subtitle' } },
    loadComponent: () => import('@features/industries/industries.component').then((m) => m.IndustriesComponent),
  },
  {
    path: 'brands',
    data: { seo: { titleKey: 'brands.hero.title', descriptionKey: 'brands.hero.subtitle' } },
    loadComponent: () => import('@features/brands/brands.component').then((m) => m.BrandsComponent),
  },
  {
    path: 'brands/:slug',
    loadComponent: () =>
      import('@features/brand-detail/brand-detail.component').then((m) => m.BrandDetailComponent),
  },
  {
    path: 'services',
    data: { seo: { titleKey: 'services.hero.title', descriptionKey: 'services.hero.subtitle' } },
    loadComponent: () => import('@features/services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'partner',
    data: { seo: { titleKey: 'partner.hero.title', descriptionKey: 'partner.hero.subtitle' } },
    loadComponent: () => import('@features/partner/partner.component').then((m) => m.PartnerComponent),
  },
  {
    path: 'request-demo',
    data: { seo: { titleKey: 'demo.hero.title', descriptionKey: 'demo.hero.subtitle' } },
    loadComponent: () => import('@features/demo/demo.component').then((m) => m.DemoComponent),
  },
  {
    path: 'request-demo/:slug',
    data: { seo: { titleKey: 'demo.hero.title', descriptionKey: 'demo.hero.subtitle' } },
    loadComponent: () => import('@features/demo/demo.component').then((m) => m.DemoComponent),
  },
  {
    path: 'contact',
    data: { seo: { titleKey: 'contact.hero.title', descriptionKey: 'contact.hero.subtitle' } },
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
