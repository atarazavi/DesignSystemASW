# Design System Testing Environment

This Angular workspace provides a scaled-down multi-business unit codebase for testing design system implementations. It replicates the architecture and patterns from the main spa-elab2 project but with simplified structure for easier design system validation.

## 🏗️ Architecture Overview

### Multi-Business Unit Structure
```
design-system-test/
├── lib/                          # Shared libraries and components
│   ├── core/                     # Core shared functionality
│   ├── lazyloaded-modules/       # Feature modules (banner, cart)
│   └── modules/                  # Reusable modules
├── projects/                     # Business unit applications
│   ├── kv/                       # KV Business Unit
│   └── ee/                       # EE Business Unit
└── .github/                      # Configuration and instructions
```

### Business Unit Features
Each BU includes:
- **Home Page**: Hero section, banners, product showcase, FAQ accordion
- **Product List Page (PLP)**: Product grid/list view, filters, pagination
- **Shared Components**: E2 Banner, navigation, product cards
- **BEM Methodology**: Consistent CSS naming conventions
- **Responsive Design**: Mobile-first approach

## 🎨 SCSS Architecture

### Variable System (CSS Custom Properties)
```css
:root {
  /* KV Brand Colors */
  --kv-primary: #f20060;
  --kv-secondary: #383838;
  
  /* EE Brand Colors (different palette) */
  --ee-primary: #0066cc;
  --ee-secondary: #003366;
  
  /* Shared System Variables */
  --spacing-xs: 0.25rem;
  --spacing-md: 1rem;
  --spacing-xl: 2rem;
}
```

### BEM Component Examples
```scss
// E2 Accordion Component
.e2-accordion {
  &__item { /* Block element */ }
  &__heading {
    &--active { /* Modifier */ }
  }
  &__body {
    &--opened { /* State modifier */ }
  }
}

// E2 Product List Item
.e2-product-list-item {
  &__image { }
  &__content { }
  &__badge {
    &--sale { /* Variant modifier */ }
    &--new { }
  }
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Angular CLI 19+

### Installation
```bash
# Install dependencies
npm install

# Build core library
ng build core
```
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
