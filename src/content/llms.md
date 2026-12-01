Material You Tailwind is a set of Material Design 3 Expressive components for React 19 and Tailwind CSS v4. It is a shadcn registry: components are copied into the project as source files under `@/components/ui/<name>` and can be edited there.

## Setup

1. In a React 19 project with Tailwind CSS v4, run `npx shadcn@latest init` if there is no `components.json`.
2. Register the registry once: `npx shadcn@latest registry add '@material-you=https://material.nanven.cn/r/{name}.json'`
3. Add the theme before any component: `npx shadcn@latest add @material-you/material-theme`. It replaces the shadcn color variables with Material roles and adds elevation shadows and animations.
4. Add components: `npx shadcn@latest add @material-you/button @material-you/text-field`
5. Give the page a Material surface, for example `<body className="bg-surface-container text-on-surface">`. Dark mode is the `dark` class on `<html>`.

Before writing a new component, check whether one below already covers it. Components are named after Material Design 3, so look up names from other libraries ("segmented control", "modal", "toast", "drawer", "sidebar") in the alias table. A component that is not in `@/components/ui` yet can be added with the shadcn command above.

## Colors

Use Material color roles. The shadcn defaults `foreground`, `muted`, `card`, `popover`, `accent`, `destructive`, `border`, `input` and `ring` do not exist in this theme.

| Instead of (shadcn)             | Use (Material You)                                             |
| :------------------------------ | :------------------------------------------------------------- |
| `bg-background`                 | `bg-surface`, or `bg-surface-container` for the app background |
| `text-foreground`               | `text-on-surface`                                              |
| `text-muted-foreground`         | `text-on-surface-variant`                                      |
| `bg-muted`                      | `bg-surface-container-high`                                    |
| `bg-card`, `bg-popover`         | `bg-surface-container-low` to `bg-surface-container-highest`   |
| `bg-accent`                     | `bg-secondary-container text-on-secondary-container`           |
| `bg-destructive`                | `bg-error text-on-error`                                       |
| `border-border`, `border-input` | `border-outline-variant`, or `border-outline` for emphasis     |
| `ring-ring`                     | `outline-secondary`                                            |
| `shadow-sm` to `shadow-xl`      | `shadow-elevation-1` to `shadow-elevation-5`                   |

Always pair a fill with its `on-` color: `bg-primary text-on-primary`, `bg-primary-container text-on-primary-container`, `bg-tertiary-container text-on-tertiary-container`. Hover and pressed states are translucent layers of the content color, for example `hover:bg-on-surface/8 active:bg-on-surface/10`.

## Icons

Components draw their own icons, such as the checkbox check or the menu chevron, as inline SVG, so no icon package is required. For icons you add yourself, use the icon library the project already has. Components size and color any `<i>` or `<svg>` icon placed inside them, so add `size-*` only to override.

If the project has no icon library yet, Material Symbols through Iconify matches the Material look:

```bash
npm install -D @iconify/tailwind4 @iconify-json/material-symbols
```

Add `@plugin "@iconify/tailwind4";` to the global CSS, then:

```tsx
<i className="icon-[material-symbols--search-rounded]" />
<i className="icon-[material-symbols--favorite-outline-rounded] size-6 text-primary" />
```

Names come from https://icon-sets.iconify.design/material-symbols/. Use the `-rounded` style; `-outline-rounded` is the unfilled version, for example for unselected navigation items.

## Component notes

- Segmented button: `ButtonGroup variant="connected"` with `Toggle` children. The group only lays them out; control selection with each toggle's `pressed` and `onPressedChange`.
- Icon-only button: `<Button icon aria-label="…">{icon}</Button>`. `Toggle` accepts `icon` too.
- Snackbar or toast: render `<Snakebar />` once near the root, then call `toast({ message, action: { label, onClick }, closable })` from `@/components/ui/snakebar`. It does not take a plain string like sonner's `toast()`.
- Navigation: `NavigationBar` at the bottom on compact screens and `NavigationRail` at the side on larger screens. A responsive app usually renders both and switches at a breakpoint.
- Ripple and state layers are built into interactive components. Use `Ripple` only for custom clickable surfaces.

## Full examples

Complete screens built from these components, useful as references for layout and composition:

- Music player: https://github.com/BolshevikNanven/material-you-tailwind/blob/main/src/blocks/music-player.tsx
- Analytics dashboard: https://github.com/BolshevikNanven/material-you-tailwind/blob/main/src/blocks/dashboard.tsx
- Support inbox: https://github.com/BolshevikNanven/material-you-tailwind/blob/main/src/blocks/support-inbox.tsx
