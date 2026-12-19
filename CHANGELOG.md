# Changelog

All notable changes to `@torch-ui/solid` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Maintenance gate**: added PR/push CI with locked installation, typecheck, full Vitest, build, package/dist reference verification, generated-artifact drift detection for tracked and untracked files under `dist/`, root `styles/`, package metadata and lockfile, and development/production dependency audits. Checkout credentials are not persisted and Actions are pinned to immutable commit SHAs.
- **Local verification**: added `npm --workspaces=false run verify` as the single offline maintainer gate, plus `scripts/verify-package.mjs` to validate package targets and every relative JS/JSX/declaration import under `dist/`.
- **Contributor intake**: added support/security boundaries, issue forms, a PR checklist, and CODEOWNERS so the sole maintainer receives actionable reports without enabling a public support commitment.
- **`FilterBuilder`**: restored the documented public API from the `forms` and root barrels, including `FilterBuilder`, `newGroup`, `newRule`, `filterGroupToExpression`, and their public types. The API reference existed, but the package exports did not expose it.

### Changed
- **Build reproducibility**: package exports are now regenerated for every non-watch build, including CI, instead of following separate local and CI branches. Builds now remove stale `dist/` entries except `dist/styles/` before parallel tsup runs, normalize text to LF through `.gitattributes`, and rename preserved-JSX chunks from path/line-ending-sensitive hashes to transitive content/dependency-graph hashes while rewriting every reference. Duplicate destination hashes fail the build before any rename. The build script exclusively owns cleanup by disabling tsup's own clean step; preserving the CSS directory prevents Vite from caching a missing style export while artifacts are rebuilt. Clean repeated and cross-path builds are byte-identical without leaving stale chunks.
- **Toolchain**: declared Node.js `>=20.19.0`, matching the installed development tooling; removed the disabled GitHub Issues URL and pointed package homepage metadata at this fork while retaining upstream authorship and licensing.
- **Dependencies (2026-12-19)**: `npm audit fix` bumped transitive `semver` 6.3.1 → 6.3.2 (ReDoS in range parsing, GHSA-rfgr-cjwv-66j6, reached through `@babel/core` in the dev toolchain). Both the full and production audits now report 0 vulnerabilities; `npm outdated` reports no in-range updates.
- **Maintenance policy (2026-12-19)**: recorded the owner's decision to accept the public `origin` while keeping this fork as a workspace member of the monorepo. Pushes to `origin` are authorized; secrets, credentials and protected content must never be pushed. `fork/release` is synchronized with `origin` at `46865cb`.
- **Release tooling**: the dormant tag-triggered publish workflow installs from `package-lock.json` with `npm ci --workspaces=false` and verifies package targets and relative references after building; `prepublishOnly` enforces the same build-and-verification gate. Package repository metadata points to this fork while upstream authorship and licensing remain unchanged.

### Fixed
- **Test environment**: `src/test/setup.ts` now rebinds JSDOM's `localStorage`/`sessionStorage` onto `globalThis`. Node ≥ 25 defines global storage accessors that return `undefined` unless `--localstorage-file` is passed, and Vitest populates JSDOM globals without overwriting existing ones, so bare `localStorage` in tests resolved to Node's empty accessor and all 6 `DarkModeToggle` tests failed with `Cannot read properties of undefined (reading 'clear')`. The full suite (455 tests) passes again.
- **Git reference guard**: linked worktrees are resolved through Git metadata, parent-repository fallback is rejected, missing refs without reflogs are reported as unverifiable, malformed loose refs and malformed reflogs fail closed, repairs are read back and compared with the expected SHA, and repair mode returns nonzero when any problem remains unresolved.
- **JSX chunk canonicalization**: chunk names now include transitive dependency identities instead of only direct dependency content hashes, and duplicate destination names abort before files are renamed. Different dependency graphs can no longer silently overwrite one another on platforms where rename replaces an existing file.
- **`FilterBuilder`**: moved cross-group drag state from a module-level signal into each `FilterBuilder` instance and forwarded it through nested groups. One builder could previously expose drop zones in every other builder; dropping there removed the item from the source tree but could not find the destination group, silently losing it. Cross-group state now starts only for primary-button drags, and document listeners are cleaned up on pointer completion, cancellation, and component disposal.

## [0.6.21-shopfaas.1] - 2026-11-26

> Prepared locally; **not published to npm**. Public npm `latest` remains upstream `0.6.20`.

### Removed
- **Dependencies**: dropped the accidental self-dependency `"@torch-ui/solid"` from `dependencies`. Because this package *is* `@torch-ui/solid`, the declaration made npm resolve the published copy into `node_modules/@torch-ui/solid` (0.6.20) and recursively nest a second one (0.6.19) beneath it — pure install/build noise. No source file imports `@torch-ui/solid`; the only consumers are workspace links (`workspace:*`) from `shopfaas-store`, `shopfaas-suite` and `packages/spa-shared`.

### Changed
- **Dependencies (2026-11-26)**: repaired the stale lockfile left by the previous `tailwind-merge` manifest bump and applied all stable-line fixes reported by `npm audit`. Updated 23 packages, including `solid-js` 1.9.15→1.9.20, `tailwind-merge` 3.6.0→3.7.1, `vitest` 4.1.11→4.1.12, `vite` 8.2.2→8.3.8, `undici` 7.29.1→7.30.2 and `source-map-js` 1.2.1→1.2.4. The development audit is now 0 vulnerabilities (previously 2 critical / 3 high / 2 moderate); the production audit remains 0. No component API changed.
- **Dependencies**: upgraded in-range toolchain deps — `@kobalte/core` 0.13.12→0.13.14, `@playwright/test` 1.58.2→1.63.0, `@testing-library/user-event` 14.6.1→14.6.7, `tailwind-merge` 3.5.0→3.6.0, `tailwindcss` 4.2.1→4.3.3, `vite-plugin-solid` 2.11.10→2.11.14, `vitest` 4.0.18→4.1.11, `solid-js` 1.9.11→1.9.15, `@types/node` 25.3.3→25.9.5; self-dep `@torch-ui/solid` pin 0.6.19→0.6.20; esbuild dev-server advisory (GHSA-g7r4-m6w7-qqqr) resolved via `npm audit fix`. Major upgrades (TypeScript 7, vitest 5, jsdom 30, jest-axe 11, jest-dom 7, @types/node 26) intentionally deferred — fork stability for monorepo consumers takes priority.
- **`Checkbox`**: spreading into Kobalte's hidden input now casts to `CheckboxInputProps` — Kobalte ≥0.13.13 types event handlers with its own `EventHandler` (`target: T`), which conflicts with Solid's JSX types (`target: DOMElement`). Type-only interop cast, no runtime change.

### Added
- **`Select`**: new `clearable` prop — when set and a value is selected, a clear (×) button appears in the trigger that resets the value back to the placeholder (fires `onValueChange('')`).
- **`Select`**: `SelectOption.icon` now also accepts a factory function (`() => JSX.Element`). The same option object is rendered twice (trigger + dropdown list), and a pre-created element can only be inserted once — the second mount rendered nothing (e.g. font previews vanishing after opening the list), forcing consumers into `as unknown as JSX.Element` casts. Icons are now resolved on each insertion; plain `JSX.Element` values are unchanged.
- **Docs**: added `FORK.md` — the maintenance contract for this in-project fork (upstream status, diff scope, version policy, component-change workflow, dist policy, environment recovery) plus §10, the machine-specific git constraint below.
- **Tooling**: added `scripts/ref-guard.ps1` — detects and repairs git refs that this machine silently drops. Root cause is documented in `FORK.md` §10: git cannot create new subdirectories under `.git/refs/`, so every ref path that needs one (`refs/heads/feature/x`, `refs/tags/v1/x`, a `git fetch`ed `refs/remotes/<remote>/<new>` branch) is written nowhere while git still reports success and exit 0. The commit object and the reflog entry *are* written, so the ref is rebuilt from the reflog's last line. `post-commit` hook wires this up automatically.

### Fixed
- **`Dialog`**: controlled dialogs that do not register a Kobalte `Dialog.Trigger` now restore focus to the previously focused external element after closing. Kobalte's modal close-autofocus path prevents the default restoration and focuses only its trigger ref; without a registered trigger that ref is empty, so focus fell to `body`. The fork now captures the external active element before moving focus into the panel and composes that fallback with `onCloseAutoFocus`, while preserving caller cancellation and the existing trigger-based behavior. Public props are unchanged.
- **`Autocomplete`**: when the caller supplies `filterOptions`, the component now passes an **always-true** `defaultFilter` to Kobalte instead of omitting it. Omitting it does **not** disable filtering: Kobalte merges props with Solid's `mergeProps`, which skips `undefined` and falls through to its built-in `contains` default — so the options the caller already filtered (typically server-side / async search hits) were filtered **a second time** against the raw input text by option label. Any hit whose label does not contain the query disappeared silently (e.g. searching members by e-mail while the label is the display name, or metaobjects by handle). Now `filterOptions` means what its doc says ("you manage options"). Callers that do **not** pass `filterOptions` are unaffected — the previous local label filter (including the "input equals selected label → show all" behaviour) still runs.
- **`DatePicker`**: `min`/`max`/`value` props are now read eagerly inside the render root via `createMemo`. Solid lazily memoizes reactive prop getters, and the previous first access happened inside the `onOpenChange` event handler (outside `createRoot`), producing the dev warning "computations created outside a `createRoot` or `render` will never be disposed" and leaking the memo. This also fixes the same warning on any page passing reactive `min`/`max` (e.g. combo bundles, discount creation). Time-picker hour/minute `<input>` now carry `id` and `name` attributes for accessibility.
- **`Select`**: controlled `value` set to `''` (e.g. selecting an empty-value option like "All" or clearing via the new clear button) now correctly resets the displayed selection to the placeholder. Previously the trigger kept showing the last selected value because `undefined` was passed to Kobalte, which treats it as "uncontrolled" and retains its internal selection. The controlled empty state now passes `null` so Kobalte clears the selection.
- **Tooling**: `scripts/ref-guard.ps1` now resolves a ref the way git does — **loose file, else `packed-refs`, else missing**. It used to read only `.git/refs/<name>`, so every branch that `git gc` / `git pack-refs --all` had packed (packing *prunes* the loose file by design) was mis-reported as `[LOST]`: 5 false positives on this repo (`main`, `fix/a11y-i18n-and-component-fixes`, `fix/drawer-detail-no-cancel`, `fix/pagination-a11y-i18n-and-kobalte-select-bug`, `pr/upstream-a11y-i18n-fixes`) while all five resolved fine via `git rev-parse`. The mirror-image blind spot was worse: `Get-AllLocalRefNames` enumerated only files on disk, so a packed branch was never checked at all — a *genuine* loss of one would have gone unnoticed. Repair mode on top of that false positive silently wrote loose refs over healthy packed ones (undoing the packing), and the `post-commit` hook runs repair mode by default. Verified with a sandboxed fixture: packed-only branches report clean, a loose/packed disagreement reports `STALE` with loose winning, a genuine `LOST` is still detected (exit 1) and rebuilt to the identical sha.

## [0.6.5] - 2026-04-13

### Fixed
- **`Breadcrumbs`**: inverted separator color changed from `text-white/30` to `text-white/50` for better contrast on dark backgrounds.
- **`MegaMenuColumn`**: gap between items increased from `gap-0.5` to `gap-1` so hover/active states no longer touch.
- **`MegaMenuSection`**: section label and children wrapped in `gap-1` flex column; removed `mb-1` from label so spacing is consistent.
- **`TableRow`**: added explicit `stripe` prop so grouped `DataTable` rows reset the stripe pattern at the start of each group instead of continuing the CSS `even:` count across group boundaries.

## [0.6.3] - 2026-04-10

### Fixed
- **`MegaMenu`**: `MegaMenu.Content` now renders **`as="div"`** instead of Kobalte’s default **`ul`**. Custom panel markup (grids, sections, `button` rows) is not valid inside `ul`, so browsers could “repair” the tree and show **progressively indented / staggered** rows when multiple items appeared in one column.
- **`MegaMenuItem`**: added **`min-w-0`** and **`text-left`** so labels stay aligned in flex layouts.
- **`MegaMenu`**: injected styles id **`torchui-mega-menu-styles-v3`** (drops legacy v1/v2 tags on mount); viewport uses **opacity** transition only — **no `width` transition** (width animation reflows text and looked blurry).

## [0.6.2] - 2026-04-10

### Fixed
- **`MegaMenu`**: viewport and content motion use **opacity-only** animations (no 3D `rotateX`, `scale`, or horizontal `translateX`) so dropdown text and icons stay sharp on HiDPI. Removed arrow `drop-shadow` filter; bumped injected stylesheet id to `torchui-mega-menu-styles-v2` and remove legacy `torchui-mega-menu-styles` on mount.
- **`MegaMenu`**: re-applied v0.6.0 **alignment** tweaks — section/item horizontal rhythm (`px-3` items, tighter column `gap-0.5`), **`MegaMenuBarLink`** underline bar stretch (`flex items-stretch` / `h-full`), description as **`div`**; item vertical padding **`py-1.5`** (with `px-3`) for density vs v0.6.0’s `py-2.5`.

## [0.6.1] - 2026-04-09

### Fixed
- Restored **`MegaMenu`** and **`Breadcrumbs`** behavior from v0.5.15 (`InvertedContext`, `inverted` prop) after an accidental regression in v0.6.0.
- **`DropdownMenu`**, **`ContextMenu`**, and many form/navigation components: repaired truncated Tailwind classes (`data-[disabled]:…`, `disabled:…`) that produced invalid CSS in v0.6.0; restored intended `cursor-not-allowed` and disabled surface styling consistent with v0.5.15.
- **`NumberField`**: stepper triggers no longer used a broken `disabled:disabled:opacity-50` class string; disabled styling matches the standalone input path.

## [0.4.0] - 2026-03-18

### Added
- `Wizard.Vertical`: new two-column layout component that combines the vertical stepper with a content panel side-by-side. Props: `step`, `stepLabels`, `variant`, `sidebarWidth` (`'sm' | 'md' | 'lg'`), `gap` (`'sm' | 'md' | 'lg' | 'xl'`), `sidebarClass`, `contentClass`, `class`, `children`. Also exported as `VerticalWizard`.

### Fixed
- `theme.css`: added `color-scheme: light` to `:root` and `color-scheme: dark` to `.dark`. Without this, Safari/WebKit on iOS and iPadOS rendered native elements (inputs, selects, scrollbars, focus rings) using the system `prefers-color-scheme` rather than the active `.dark` class, causing those elements to appear inverted relative to the page theme.
- `WizardStepper` (vertical): refactored to a track-column layout (`flex-col items-center`) so the connector line is always pixel-perfect centered under the step circle regardless of variant or label length.

## [0.3.6] - 2026-03-18

### Fixed
- `Carousel`: `setInterval` callback was reading `local.slides` (a prop getter) on every tick, which re-evaluated the prop expression and created JSX outside the reactive tree, causing "computations created outside createRoot or render" warnings. Fixed by wrapping `local.slides` in `createMemo`, so the timer reads a stable cached value instead of re-evaluating JSX on each tick.

## [0.3.5] - 2026-03-17

### Changed
- **All form components** (`Input`, `TextArea`, `Select`, `Autocomplete`, `NumberField`, `DatePicker`, `DateRangePicker`, `MultiSelect`, `RadioGroup`, `Slider`, `Switch`, `TimePicker`, `ColorPicker`, `CodeInput`, `Checkbox`, `FileUpload`): `error` and `helperText` props widened from `string` to `JSX.Element`, allowing rich content like links or formatted text in validation messages and hints.
- `PromptWithAction`: `actionLabel` widened from `string` to `JSX.Element`.
- `AlertDialog`: `description` widened from `string` to `JSX.Element`.
- `EmptyState`: `description` widened from `string` to `JSX.Element`.

### Fixed
- `Checkbox`: label was visually lower than the box due to line-height half-leading. Changed wrapper to `items-center` and removed manual `mt-0.5`/`mt-[3px]` offset on the control. Also changed inner row from `inline-flex` to `flex` to eliminate 2px descender gap when the checkbox is used inside a flex row alongside other controls.
- `RadioGroup`: same alignment fix — items without a `description` now use `items-center`; `mt-0.5` on the radio circle is applied only when a description is present (multi-line layout).
- `Link`: always renders `inline-flex items-center` instead of plain `inline`, fixing vertical misalignment when used as a flex child alongside form controls.

## [0.3.4] - 2026-03-17

### Added
- `Link`: New `iconStart` and `iconEnd` props (`JSX.Element`) for inline icons. When either is set, the link renders as `inline-flex items-center gap-1`.
- `Tag`: New `iconStart` and `iconEnd` props (`JSX.Element`) for inline icons before/after the label.
- `Input`: New `prefix` and `suffix` props for fixed text/content segments separated by a border divider (e.g. `prefix="https://"`, `suffix=".com"`). Unlike `startAdornment`/`endAdornment`, these render outside the text area entirely so typed text can never overflow into them.

### Fixed
- `Input`: When `suffix` or `prefix` is present, the border and focus ring move to the wrapper container so the compound input renders as a single cohesive unit.

## [0.3.3] - 2026-03-15

### Changed
- `CodeBlock`: Removed built-in `prismjs` dependency. Syntax highlighting is now opt-in via a `highlighter` prop — pass any function `(code: string, language: string) => string | Promise<string>` (e.g. Prism, Shiki, highlight.js). Without a highlighter, code renders as plain text. This eliminates the `prismjs` peer dependency and all related CJS/ESM interop issues across bundlers and runtimes.

### Removed
- `prismjs` removed from `peerDependencies`. Consumers handle their own highlighter.

## [0.3.2] - 2026-03-15

### Fixed
- CSS files now shipped at root-level `styles/` in addition to `dist/styles/` so that `@import '@torch-ui/solid/styles/theme.css'` resolves correctly in `@tailwindcss/vite` and other CSS processors that use physical file paths rather than the `exports` map.

## [0.3.1] - 2026-03-15

### Added
- `--surface-stripe` CSS token — programmatically 1.5% darker than `surface-raised`, used for even striped table rows. Fully dynamic: adapts to any `--surface-light` / `--surface-dark` seed.
- `--color-surface-stripe` registered in `@theme` so `bg-surface-stripe` is available as a Tailwind utility.

### Changed
- **Surface elevation ladder refined** — `--surface-light` default updated to `#fdfdfd`; `--surface-raised` derives via `color-mix` from seed (lighter than base in light mode, lighter than base in dark mode).
- **Disabled form inputs** (`Input`, `CodeInput`, `Select`, `NumberField`, `TextArea`) now use `bg-surface-dim` so disabled fields are visibly muted against the page background.
- **Tag** dark-mode variant backgrounds (`success`, `warning`, `danger`, `info`) now use opacity-based tints (e.g. `success-500/20`) for consistency with the `primary` variant.
- **Table** `thead`/`tfoot` use `bg-surface-overlay`; body rows use `bg-surface-raised`; striped even rows use `bg-surface-stripe`; row hover uses `hover:bg-primary-500/20` (works in both light and dark mode).
- **CodeBlock** container background changed to `bg-surface-raised`; collapsible "Show code" trigger uses `bg-surface-overlay` (was transparent when embedded, making it invisible).

## [0.2.0] - 2026-03-13

### Changed (Breaking)
- **Compound component pattern** for `DropdownMenu`, `ContextMenu`, `Tooltip`, `Popover`, `HoverCard`, `Collapsible`, `MenuBar` (previously `NavigationMenu`), `MegaMenu`, and `Wizard`/`Stepper`. Sub-components are now accessed as properties of the root (e.g. `DropdownMenu.Trigger`, `HoverCard.Content`) instead of separate named exports. Update imports accordingly.
- `HoverCard.Content` `showArrow` now defaults to `true` (was `false`). Pass `showArrow={false}` to opt out.

### Fixed
- Resolved `computations created outside a createRoot or render will never be disposed` SolidJS warning — caused by JSX expressions in module-level data arrays in consumer apps, not by the icon helper.
- Fixed infinite recursion in `Collapsible`, `DropdownMenu`, `ContextMenu`, and `Tooltip` caused by `Object.assign` mutating Kobalte's namespace object — original sub-component references are now captured before reassignment.
- Fixed `MegaMenu` full-width variant opening taller than content then shrinking — removed `height` from viewport CSS transition so height snaps immediately.

## [0.1.1] - 2026-03-10

### Added
- `MegaMenuBarLink` exported from `@torch-ui/solid/navigation` barrel
- `FileUploadLabels` interface and `labels` prop on `FileUpload` — override any of the 27 built-in UI strings (dropzone copy, button text, aria-labels, status text, validation errors, summary messages) for full localisation support; English defaults preserved for backwards compatibility

### Fixed
- Component prop corrections across navigation components

## [0.1.0] - 2026-03-09

### Added
- Initial release of `@torch-ui/solid`
- 60+ accessible components across actions, charts, data-display, feedback, forms, layout, navigation, overlays, and typography
- Full SolidJS reactivity with Kobalte accessible primitives (ARIA, keyboard navigation)
- Tailwind CSS v4 theming via `theme.css` CSS custom properties (`surface-*`, `ink-*`, `primary-*`, `danger-*`, `success-*`, `warning-*`, `info-*`)
- Bring-your-own-icons model via `IconsProvider` — built-in Lucide-derived SVG defaults with per-icon overrides
- Custom drag-and-drop for `ReorderableList` and `MultiSelect` (no external DnD library)
- Subpath exports: `@torch-ui/solid/actions`, `/forms`, `/layout`, `/overlays`, `/navigation`, `/data-display`, `/feedback`, `/typography`, `/charts`
- `CodeBlock` with Prism syntax highlighting, language switcher, line numbers, collapsible, and forced dark mode
- `ColorPicker` with HSB area, hue slider, hex/RGB/HSL/HSB channel fields, presets, last-used colors, `error` and `helperText` support
- `DatePicker`, `Autocomplete`, `MultiSelect`, `FileUpload`, `Select`, `Slider`, `NumberField`, `CodeInput`
- `DataTable` / `TablePanel` with sorting, filtering, pagination, and column visibility
- `Sidebar`, `Drawer`, `Dialog`, `AlertDialog`, `Popover`, `Tooltip`, `HoverCard`, `ContextMenu`, `DropdownMenu`, `SearchPalette`
- `Chart` and `Sparkline` (Chart.js peer dep, optional)
- `DarkModeToggle` — reads `localStorage` and `prefers-color-scheme`, reacts to OS theme changes, persists user preference
- Component height scale tokens (`--torch-h-xs` through `--torch-h-xl`) for resizing all interactive controls globally
- 423 unit tests across 69 test files

