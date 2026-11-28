# Changelog

## 3.0.0

Prompt is now based on Bootstrap 5.3. The design (colors, soft buttons, solid outline buttons, input hover shadows,
header and navbar components, skeleton loader) is unchanged; Bootstrap's own components follow Bootstrap 5.

### Breaking changes

- Requires Bootstrap 5.3. Bootstrap is now a peer dependency instead of a dependency.
- Markup follows Bootstrap 5 (see the [Bootstrap 5 migration guide](https://getbootstrap.com/docs/5.3/migration/)),
  e.g. `.ms-*`/`.me-*` instead of `.ml-*`/`.mr-*`, `.form-check` instead of `.custom-control`, `.btn-close` instead of `.close`.
- The navbar server badge uses Bootstrap 5's input group markup without `.input-group-prepend`/`.input-group-append`:
  `.server-badge-group > .input-group > .server-badge-label + .server-badge + .server-badge-icon`.
- Bootstrap's `.placeholder` utility is not included, since Prompt's skeleton loader keeps that class name.
- The Sass entry points import `bootstrap/scss/...` without the `~` prefix.

### Changes

- Text on colored backgrounds still uses the YIQ contrast check of Prompt 2 (e.g. white text on `info` and `primary`).
- The dark theme uses Bootstrap 5's dark mode colors for alerts, list groups and other subtle backgrounds.
- `$theme-colors` defined before importing Prompt are added to Prompt's theme colors.
- Prompt's own Sass uses the module system (`sass:color`, `sass:math`, `sass:map`) and compiles without deprecation warnings.
- Built with Dart Sass and Vite instead of node-sass and webpack; the npm package only contains `dist/` and `scss/`.
- Documentation updated to Bootstrap 5 and deployed with GitHub Actions.
