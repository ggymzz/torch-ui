# @torch-ui/solid

A SolidJS component library built on [Kobalte](https://kobalte.dev) primitives and [Tailwind CSS](https://tailwindcss.com).

## Maintenance status

This is the ShopFaaS-maintained fork of TorchUI. Upstream stopped at `0.6.20`; this fork carries the fixes and features used by ShopFaaS.

- **npm publication is paused.** The public npm `latest` remains upstream `0.6.20`. Version `0.6.21-shopfaas.1` is prepared locally and has **not** been published.
- The supported consumption path is the ShopFaaS monorepo workspace, which resolves this package to the tracked `dist/` and `styles/` artifacts.
- Public Issues and Discussions are disabled. See [SUPPORT.md](SUPPORT.md) for bug/feature intake and [SECURITY.md](SECURITY.md) for private security reporting.

## Installation

### ShopFaaS workspace

Run `bun install` from the monorepo root. The store, suite, and `packages/spa-shared` consume this fork through `workspace:*`; no separate package install is needed.

For development inside this fork:

```bash
npm ci --workspaces=false
npm --workspaces=false run verify
```

Use Node.js 20.19 or newer; Node.js 24 is the CI baseline. Always pass `--workspaces=false` to npm commands run inside this nested repository.

`verify` is the offline maintainer gate. Every build removes stale `dist/` output except the `dist/styles/` directory, then generates LF-normalized JSX chunks with path-independent names, so clean clones and repeated builds produce the same artifact set. The build script owns cleanup and disables tsup's own clean step; keeping the CSS targets in place also prevents Vite from caching a missing export during rebuilds. Run `npm --workspaces=false run audit` separately when network access is available.

### Published releases

Do not assume `npm install @torch-ui/solid` installs this fork's changes. External consumers should wait for an explicitly published fork release or use a maintainer-authorized Git revision.

## Setup

After installing, add a `@source` directive to your main CSS file so Tailwind scans TorchUI's classes:

```css
@import "tailwindcss";
@import "@torch-ui/solid/styles/theme.css";

@source "../node_modules/@torch-ui/solid/dist";
```

For class-based dark mode (e.g. `<html class="dark">`), add the custom variant:

```css
@import "tailwindcss";
@import "@torch-ui/solid/styles/theme.css";

@custom-variant dark (&:where(.dark, .dark *));
@source "../node_modules/@torch-ui/solid/dist";
```

## Usage

```tsx
import { Button } from '@torch-ui/solid/actions';
import { Input } from '@torch-ui/solid/forms';
import { Card } from '@torch-ui/solid/layout';

function App() {
  return (
    <Card>
      <Input label="Name" placeholder="Enter your name" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

## Components

### Actions
- Button, ButtonGroup, Link, Copy, DarkModeToggle

### Forms
- Input, TextArea, Select, Checkbox, Switch, RadioGroup
- NumberField, Slider, DatePicker, DateRangePicker, TimePicker, ColorPicker, FileUpload
- Autocomplete, MultiSelect, CodeInput, FilterBuilder
- FieldPicker, ReorderableList, RelativeDateDefaultInput
- FilterBuilder helpers: `newGroup`, `newRule`, `filterGroupToExpression`

### Layout
- Card, Grid, Container, Section, Inline, Divider
- Accordion, Collapsible, Form, FormActions
- CodeBlock, TablePanel, WizardStepper, PageHeading, BlockQuote, PromptWithAction

### Overlays
- Dialog, Drawer, Popover, Tooltip, AlertDialog, ContextMenu, HoverCard, SearchPalette

### Navigation
- Tabs, Breadcrumbs, DropdownMenu, Pagination, ViewSwitcher
- NavigationMenu, MegaMenu, Sidebar

### Data Display
- Table, DataTable, Image, Avatar, AvatarGroup, Badge, Tag, Kbd
- Persona, StatCard, EmptyState, Carousel, ColorSwatch
- Timeline, TreeView, Video

### Feedback
- Alert, Banner, AlertDialog, Loading, Progress, Toast
- Skeleton, SkeletonBlocks, PasswordStrengthIndicator

### Typography
- Code, BlockQuote, Icon

### Charts
- Chart, Sparkline

## Theming

TorchUI uses a semantic color system built on three concepts:

- **Surface** - the canvas (backgrounds, containers)
- **Ink** - the pen (text, borders, icons)
- **Primary** - accents (brand colors, active states)

### CSS Variables

Override just these base values in your CSS — TorchUI generates the full `50`–`950` palette for each color automatically via `color-mix()`:

```css
:root {
  /* Ink: dark value used in light mode, light value used in dark mode */
  --ink-light:     #18181c;
  --ink-dark:      #f0f0f2;

  /* Surface: base canvas color per mode */
  --surface-light: #fafafa;
  --surface-dark:  #020b13;

  /* Brand / semantic colors — each generates a full 50–950 scale */
  --primary: #ff7547;
  --success: #0dcd51;
  --warning: #ebd405;
  --danger:  #f12828;
  --info:    #10b3f4;
}
```

You can also override the component height scale to resize all interactive controls (buttons, inputs, selects, etc.) at once:

```css
:root {
  --torch-h-xs: 1.75rem;  /* 28px */
  --torch-h-sm: 2rem;     /* 32px */
  --torch-h-md: 2.25rem;  /* 36px — default */
  --torch-h-lg: 2.5rem;   /* 40px */
  --torch-h-xl: 2.75rem;  /* 44px */
}
```

### Dark Mode

Dark mode is class-based. TorchUI components switch automatically when `.dark` is present on the root element.

The built-in `<DarkModeToggle />` component handles this automatically — it reads `localStorage` and `prefers-color-scheme` on mount, persists user preference, and reacts to OS theme changes while the app is open.

#### Preventing flash of light mode

On first visit, users with a dark OS theme may briefly see light mode before the component mounts. Add this blocking script to your HTML `<head>` to prevent it:

```html
<script>
  (function() {
    var stored = localStorage.getItem('torch-theme')
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark')
    }
  })()
</script>
```

This runs before paint so dark mode users see dark immediately. `<DarkModeToggle />` syncs with the class on mount.

### Available Tokens

| Group | Tokens | Usage |
|---|---|---|
| `surface-*` | `base`, `raised`, `dim`, `overlay`, `border` | Backgrounds, containers |
| `ink-*` | `50` – `950` | Text, icons, borders |
| `primary-*` | `50` – `950` | Brand, accents, focus rings |
| `success-*` | `50` – `950` | Confirmations, positive states |
| `warning-*` | `50` – `950` | Cautions |
| `danger-*` | `50` – `950` | Errors, destructive actions |
| `info-*` | `50` – `950` | Informational states |

## Documentation

- [Component API reference](skill/reference/)
- [Maintenance contract](FORK.md)
- [Contributing and verification](CONTRIBUTING.md)
- [Support scope](SUPPORT.md)
- [Security reporting](SECURITY.md)

The upstream documentation remains available at https://torch-ui.dev, but it may describe APIs that differ from this fork.

## Icons

TorchUI includes built-in SVG icons for key UI chrome elements (chevrons, close, calendar, etc.) derived from [Lucide](https://lucide.dev). Components were designed with Lucide's style in mind, but any icon library works.

<IconsProvider> is only needed if you want to swap out TorchUI's default Lucide icons for ones that match your own icon set. For general icon usage in your own code, just import from whatever library you prefer — no configuration needed.

```tsx
import { IconsProvider } from '@torch-ui/solid'

<IconsProvider icons={{ chevronDown: MyChevronDown }}>
  <App />
</IconsProvider>
```

You can override as many or as few icons as you like — unspecified icons fall back to the built-in defaults. For a full list of overridable icon keys see the `TorchUIIcons` interface exported from `@torch-ui/solid`.

## Requirements

### Peer Dependencies

| Package | Version | Notes |
|---|---|---|
| [solid-js](https://www.solidjs.com) | ^1.9.0 | Required |
| [tailwindcss](https://tailwindcss.com) | ^4.0.0 | Required |
| [@kobalte/core](https://kobalte.dev) | >=0.13.11 | Required — accessible primitives (ARIA, keyboard nav) |
| [chart.js](https://www.chartjs.org) | ^4.0.0 | Optional — only needed if using `Chart` or `Sparkline` |

`CodeBlock` does not require Prism as a peer dependency.

## License

MIT © Sean Dowd
