# Angular Enterprise Website Framework

A portable, multi-brand corporate website framework built with **Angular 19**, **TypeScript**, and **SCSS**. The same codebase supports multiple corporate websites by changing configuration files only.

**First implementation:** [InfraMind Technologies](https://www.inframindtech.com)

---

## Quick Start

```bash
cd inframind
npm install
npm start          # Development server at http://localhost:4200
npm run build      # Production build to dist/inframind
```

---

## Project Structure

```
src/
├── brands/
│   └── inframind/              # Brand-specific (COPY for new brand)
│       ├── brand.config.ts     # Company name, logos, contact, social
│       ├── theme.config.ts     # All colors and design tokens
│       ├── assets/             # Logo, favicon
│       ├── data/               # navigation.json, solutions.json, etc.
│       └── i18n/               # en.json, ar.json
├── styles/                     # Global SCSS (breakpoints, utilities, RTL)
└── app/
    ├── core/                   # Services, models, initializers (portable)
    ├── shared/                 # Reusable UI components (portable)
    └── features/               # Page-level components (portable)
```

### Architecture Layers

| Layer | Purpose | Portable? |
|-------|---------|-----------|
| `core/` | BrandService, ThemeService, ContentService, LanguageService, ContactService | Yes |
| `shared/` | Navbar, Footer, Button, Card, Hero, Section, Modal, Carousel, ContactForm, LanguageSwitcher | Yes |
| `features/` | Home, About, Solutions, Industries, Brands, Services, Partner, Contact | Yes |
| `brands/<id>/` | Brand identity, theme, content, translations | **Replace per site** |

---

## Adding a New Brand

1. **Copy the brand folder:**
   ```bash
   cp -r src/brands/inframind src/brands/newco
   ```

2. **Update brand config** in `src/brands/newco/brand.config.ts`:
   - Company name, logos, favicon paths
   - Contact details and social links
   - Website URL

3. **Update theme** in `src/brands/newco/theme.config.ts` (see [Changing Theme](#changing-theme))

4. **Replace assets** in `src/brands/newco/assets/` (logo.svg, logo-dark.svg, favicon.ico)

5. **Update content JSON** in `src/brands/newco/data/`:
   - `navigation.json` — site navigation
   - `solutions.json`, `industries.json`, `brands.json`, `services.json`

6. **Update translations** in `src/brands/newco/i18n/en.json` and `ar.json`

7. **Point to the new brand** — update two files:

   `tsconfig.json` path alias:
   ```json
   "@brand/*": ["src/brands/newco/*"]
   ```

   `src/app/core/config/active-brand.ts`:
   ```typescript
   export { brandConfig } from '@brand/brand.config';
   export { themeConfig } from '@brand/theme.config';
   ```

8. Rebuild: `npm run build`

---

## Changing Theme

All colors are defined in **one file**: `src/brands/<brand>/theme.config.ts`

```typescript
export const themeConfig: ThemeConfig = {
  colors: {
    primary: '#051F3D',      // Change this to rebrand
    secondary: '#0077CC',
    accent: '#28A745',
    // ...
  },
};
```

`ThemeService` injects these as CSS custom properties on `:root` at startup. Components use SCSS variables that reference CSS vars — never hardcoded hex values.

### Generated CSS Variables

| Variable | Source |
|----------|--------|
| `--color-primary` | `colors.primary` |
| `--color-secondary` | `colors.secondary` |
| `--color-accent` | `colors.accent` |
| `--color-background` | `colors.background` |
| `--color-surface` | `colors.surface` |
| `--color-text` | `colors.text` |
| `--color-text-muted` | `colors.textMuted` |
| `--color-border` | `colors.border` |
| `--color-gradient` | `colors.gradient` |
| `--font-family` | `typography.fontFamily` |
| `--radius-sm/md/lg` | `borderRadius.*` |
| `--spacing-xs` through `--spacing-xxl` | `spacing.*` |

---

## Adding a Language

1. **Create translation file:** `src/brands/<brand>/i18n/fr.json` (copy structure from `en.json`)

2. **Register in LanguageService** (`src/app/core/services/language.service.ts`):
   ```typescript
   readonly languages: LanguageOption[] = [
     { code: 'en', label: 'EN', direction: 'ltr' },
     { code: 'ar', label: 'عربي', direction: 'rtl' },
     { code: 'fr', label: 'FR', direction: 'ltr' },  // Add this
   ];
   ```

3. **Update the `SupportedLanguage` type** in the same file:
   ```typescript
   export type SupportedLanguage = 'en' | 'ar' | 'fr';
   ```

4. The `LanguageSwitcherComponent` automatically picks up new languages from the service.

---

## Creating New Pages

1. **Create feature component:**
   ```bash
   ng generate component features/my-page --standalone
   ```

2. **Add route** in `src/app/app.routes.ts`:
   ```typescript
   {
     path: 'my-page',
     loadComponent: () => import('@features/my-page/my-page.component').then(m => m.MyPageComponent),
   }
   ```

3. **Add navigation entry** in `src/brands/<brand>/data/navigation.json`:
   ```json
   { "id": "my-page", "labelKey": "nav.myPage", "route": "/my-page", "order": 9 }
   ```

4. **Add translation keys** in `en.json` and `ar.json`:
   ```json
   { "nav": { "myPage": "My Page" } }
   ```

5. Compose the page using shared components (`app-hero`, `app-section`, `app-card`, etc.)

---

## Contact Backend

The contact form uses an abstract `ContactService`. Swap the implementation in `src/app/app.config.ts`:

### Mock (default — logs to console)
```typescript
{ provide: ContactService, useClass: MockContactService }
```

### REST API
```typescript
{ provide: ContactService, useClass: ApiContactService },
{ provide: API_CONTACT_CONFIG, useValue: { endpoint: 'https://api.example.com/contact' } }
```

### EmailJS
```typescript
{ provide: ContactService, useClass: EmailjsContactService },
{ provide: EMAILJS_CONFIG, useValue: { serviceId: '...', templateId: '...', publicKey: '...' } }
```

---

## Portability Guide

To use this framework for a new corporate website in a separate repository:

### What to copy (the framework)
- `src/app/core/` — all services, models, loaders, initializers
- `src/app/shared/` — all reusable components
- `src/app/features/` — page templates (customize content)
- `src/styles/` — SCSS architecture
- `angular.json`, `tsconfig.json`, `package.json`

### What to replace (the brand)
- `src/brands/<brand>/` — entire folder with new brand config
- `src/app/core/config/active-brand.ts` — pointer to new brand
- `tsconfig.json` — `@brand/*` path alias

### What NOT to hardcode
- No company names, logos, or colors in components
- No UI text in templates — use `{{ 'key' | translate }}` or `titleKey` inputs
- No hex color literals in SCSS — use `var(--color-*)` via `_variables.scss`

---

## Shared Component Library

| Component | Selector | Key Inputs |
|-----------|----------|------------|
| Navbar | `app-navbar` | Auto-loads from BrandService + navigation.json |
| Footer | `app-footer` | Auto-loads from BrandService |
| Button | `app-button` | `variant`, `size`, `route`, `href` |
| Card | `app-card` | `titleKey`, `descriptionKey`, `icon`, `ctaKey` |
| Hero | `app-hero` | `titleKey`, `subtitleKey`, CTA keys |
| Section | `app-section` | `titleKey`, `subtitleKey`, `alt`, `centered` |
| Modal | `app-modal` | `isOpen`, `titleKey` |
| Carousel | `app-carousel` | `items`, `autoplay`, `showControls` |
| ContactForm | `app-contact-form` | `showSubject`, `submitLabelKey` |
| LanguageSwitcher | `app-language-switcher` | EN/AR toggle |

---

## Responsive Design

Mobile-first SCSS mixins in `src/styles/_breakpoints.scss`:

```scss
@include mobile-only { }   // < 768px
@include tablet-up { }     // >= 768px
@include desktop-up { }    // >= 1024px
@include wide-up { }       // >= 1280px
```

Utility classes: `.container`, `.grid`, `.grid--2`, `.grid--4`, `.hide-mobile`, `.hide-desktop`

RTL support via `[dir='rtl']` selectors and CSS logical properties (`margin-inline-start`, `inset-inline`).

---

## Tech Stack

- **Angular 19** — Standalone components, signals, lazy routes
- **TypeScript 5.7** — Strict mode
- **SCSS** — CSS custom properties theme system
- **@ngx-translate/core 18** — Runtime i18n with EN/AR + RTL/LTR
- **RxJS 7** — Content caching with shareReplay

---

## License

Proprietary — InfraMind Technologies
