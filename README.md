<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="images/icon-dark.png">
    <img src="images/icon-light.png" alt="Hugo Fraktur icon: a blackletter f" width="96" height="96">
  </picture>
</p>

<h1 align="center">Hugo Fraktur Theme</h1>

A clean, ultra-minimalist Hugo theme featuring distinctive Fraktur headings combined with modern Inter typography. Strictly Black & White, zero external dependencies, self-hosted variable fonts, native dark/light mode with toggle, and frictionless typography.

<p align="center">
  <img src="images/desktop-light.png" alt="Hugo Fraktur on desktop, light mode: home page" width="49%">
  <img src="images/desktop-dark.png" alt="Hugo Fraktur on desktop, dark mode: blog list" width="49%">
</p>

<p align="center">
  <img src="images/mobile-light-home.png" alt="Hugo Fraktur on mobile, light mode: home page" width="24%">
  <img src="images/mobile-dark-blog.png" alt="Hugo Fraktur on mobile, dark mode: blog list" width="24%">
  <img src="images/mobile-light-projects.png" alt="Hugo Fraktur on mobile, light mode: projects page" width="24%">
  <img src="images/mobile-dark-projects.png" alt="Hugo Fraktur on mobile, dark mode: projects page" width="24%">
</p>

<p align="center"><sub>Live demo: <a href="https://nathan.swiss">nathan.swiss</a> · On Hugo Themes: <a href="https://themes.gohugo.io/themes/hugo-fraktur-theme/">themes.gohugo.io</a></sub></p>

## Highlights & Features (v1.7.3)

- **Dominium design system**: the theme now follows the public [Dominium design system](https://github.com/nthnbch/dominium_design-system): `--d-*` tokens (`assets/scss/_tokens.scss`), Fibonacci spacing and radii, a golden-ratio type scale, line height 1.618, and pure greys with zero hue. Blackletter (DominiumFraktur) stays on titles; section headings and body text use Inter.

- **Strictly Black & White**: Pure monochrome palette with semantic CSS variables (`--bg`, `--text`, `--border`, `--code-bg`, `--link`), mapped on the Dominium tokens. Syntax highlighting is greyscale too.
- **Dark & Light Modes**: 
  - Automatically respects user's OS preference (`prefers-color-scheme`).
  - Interactive header toggle with persistent `localStorage` storage and 0 FOUC (no flash of wrong theme).
- **100% Self-Hosted Fonts**:
  - **DominiumFraktur** for headings, brand logo, and title elements: UnifrakturCook with one crack in every letter, digit and `&`, each in a different place (SIL OFL 1.1).
  - **Inter Variable** (`InterVariable.woff2`, `InterVariable-Italic.woff2`) for crisp, readable body text.
  - Zero external calls (no Google Fonts tracking, GDPR/FADP compliant, works fully offline).
- **Frictionless Link Hover**: Subtle animated text underline offset on hover for an ultra-clean feel.
- **Sticky Header**: The top menu stays in view while scrolling long pages, on desktop and mobile.
- **Accessible Navigation**: skip link, semantic landmarks, current page announced, visible keyboard focus, and a mobile menu that works with a keyboard and a screen reader (focus moves into it, `Escape` closes it, the page behind is inert). Syntax highlighting meets the WCAG AA contrast ratio in light and dark.
- **Built-in 404 Page**: A `lost.` error page in the theme's style, `noindex` and without canonical. On Apache, point to it with `ErrorDocument 404 /404.html` in `static/.htaccess`.
- **Default Favicon**: A DominiumFraktur icon set ships with the theme. To use your own, put files with the same names in your site's `static/` folder, or override `layouts/partials/favicon.html`.
- **Configurable Footer**: Customizable theme attribution (`themeName`, `themeRepo`), design system credit (`designSystemName`, `designSystemRepo`, hide it with `showDesignSystem = false`) and optional build metadata.
- **No Pagination / No Taxonomies Bloat**: Designed for focused, long-form reading and clear chronological lists.
- **SEO & Structured Data**: Built-in Open Graph, Twitter Cards, Schema.org Person metadata, and semantic HTML5.
- **Performance & Privacy**: Zero tracking, minimal CSS/JS footprint (<15 KB total assets).

## Demo

- Live demo: [nathan.swiss](https://nathan.swiss)
- Hugo Themes page: [themes.gohugo.io/themes/hugo-fraktur-theme](https://themes.gohugo.io/themes/hugo-fraktur-theme/)

---

## Installation

### Method 1: Git Submodule (Recommended)

From your Hugo site root:

```bash
git submodule add https://github.com/nthnbch/hugo-fraktur-theme themes/hugo-fraktur-theme
```

### Method 2: Hugo Module

```bash
hugo mod init my-site
```

Add the theme to your configuration:

```toml
theme = ["github.com/nthnbch/hugo-fraktur-theme"]
```

### Method 3: Clone

```bash
git clone https://github.com/nthnbch/hugo-fraktur-theme themes/hugo-fraktur-theme
```

---

## Configuration

Add the theme settings to your `config.toml` (or `hugo.toml`):

```toml
baseURL = "https://example.com/"
languageCode = "en"
title = "My Fraktur Blog"
theme = "hugo-fraktur-theme"

# Disable taxonomies for minimalist simplicity
disableKinds = ["taxonomy", "term"]

[params]
  # Homepage display options
  showIntroContentOnHomepage = true
  showPostsOnHomepage = true

  # Theme toggle button in header (default: true)
  enableThemeToggle = true

  # Frame border around the site (optional)
  addFrame = false

  # Configurable footer theme attribution
  themeName = "Fraktur"
  themeRepo = "https://github.com/nthnbch/hugo-fraktur-theme"
  # Footer: "Design system: Dominium" (set showDesignSystem = false to hide it)
  showDesignSystem = true
  designSystemName = "Dominium"
  designSystemRepo = "https://github.com/nthnbch/dominium_design-system"
  
  # Optional build info in footer (e.g. "100/100 Lighthouse")
  # buildTime = "100/100 Lighthouse"

  # Analytics (optional)
  # google_analytics_id = "G-XXXXXXXXXX"
  # plausible_analytics_domain = "example.com"

[menu]
  [[menu.main]]
    identifier = "home"
    name = "Home"
    url = "/"
    weight = 1
  [[menu.main]]
    identifier = "posts"
    name = "Blog"
    url = "/posts/"
    weight = 2
  [[menu.main]]
    identifier = "about"
    name = "About"
    url = "/about/"
    weight = 3
  [[menu.main]]
    identifier = "contact"
    name = "Contact"
    url = "/pages/contact/"
    weight = 4
```

---

## Social Links

Define your social links in `data/social.json`:

```json
{
  "links": [
    {
      "name": "GitHub",
      "url": "https://github.com/yourusername"
    },
    {
      "name": "LinkedIn",
      "url": "https://linkedin.com/in/yourusername"
    },
    {
      "name": "X / Twitter",
      "url": "https://x.com/yourusername"
    }
  ]
}
```

---

## Customization & Overrides

### CSS Variables

To tweak colors or spacing, create `assets/css/extended/custom.css` in your site:

```css
:root,
[data-theme="light"] {
  --bg: #ffffff;
  --text: #111111;
  --text-muted: #555555;
  --border: #d4d4d4;
  --code-bg: #f5f5f5;
  --link: #111111;
}

[data-theme="dark"] {
  --bg: #0f0f0f;
  --text: #eeeeee;
  --text-muted: #999999;
  --border: #333333;
  --code-bg: #1a1a1a;
  --link: #eeeeee;
}
```

---

## Example Site

An `exampleSite` directory is included in the repository. You can preview it locally:

```bash
cd exampleSite
hugo server --themesDir=../.. --theme=hugo-fraktur-theme
```

---

## License

MIT License — see [LICENSE](LICENSE) for details.

## Author

Created with care by [Nathan Buache](https://nathan.swiss) ([@nthnbch](https://github.com/nthnbch)).
