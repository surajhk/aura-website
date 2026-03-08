# Aura – Project Guide for Claude

## Product Overview

**Aura** is a personalized luxury beauty and gifting e-commerce website. The brand focuses on premium skincare products and curated gift sets that can be personalized (monogrammed, engraved, custom messages). Target audience is affluent shoppers looking for meaningful, high-quality gifts.

**Brand Tagline:** "Beauty Meets Luxury"
**Brand Values:** Natural, personalized, premium, clean, elevated

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 7
- **Styling:** Plain CSS (no Tailwind, no CSS-in-CSS-modules) — two files: `src/index.css` (globals/variables) and `src/App.css` (components)
- **Icons:** lucide-react (`^0.577.0`) — avoid deprecated icons (Instagram, Twitter, Facebook); use inline SVG for social icons instead
- **Fonts:** Google Fonts — `Playfair Display` (headings) + `Inter` (body), loaded in `index.html`
- **Package Manager:** npm

---

## Commands

```bash
npm run dev        # Start dev server (opens on localhost:5173 or next available port)
npm run build      # TypeScript check + Vite production build
npm run lint       # ESLint
npm run preview    # Preview production build
```

---

## Project Structure

```
Website 2/
├── src/
│   ├── main.tsx          # React entry point
│   ├── App.tsx           # Single-page app — all sections in one component
│   ├── App.css           # Component-level styles
│   ├── index.css         # CSS variables, resets, global utilities
│   └── assets/           # Static assets (if any)
├── public/               # Public static files
├── index.html            # HTML shell — fonts loaded here
├── design 1.png          # Reference design (light beauty brand aesthetic)
└── CLAUDE.md             # This file
```

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#ffffff` | Main page background |
| `--bg-secondary` | `#f7f5f2` | Section backgrounds (blog, features) |
| `--bg-accent` | `#eef4ee` | Subtle green-tinted backgrounds |
| `--text-primary` | `#1c1c1e` | Headings, primary text |
| `--text-secondary` | `#6b6b6b` | Subtext, descriptions |
| `--text-muted` | `#9a9a9a` | Timestamps, footnotes |
| `--accent-green` | `#4d7c59` | Primary brand accent (buttons, tags, links) |
| `--accent-green-light` | `#6a9e79` | Hover states, lighter accents |
| `--accent-green-dark` | `#3a5e43` | Darker hover / pressed states |
| `--accent-green-bg` | `#eef4ee` | Green-tinted chip/badge backgrounds |
| `--border-color` | `#e8e4df` | Card borders, dividers |

### Typography

- **Headings** (`h1`–`h4`, `.font-serif`): `Playfair Display`, serif
- **Body / UI**: `Inter`, sans-serif
- Hero title: `4.2rem`, `font-weight: 400`
- Section titles: `2.2rem`, `font-weight: 400`

### Spacing & Shape

- Container max-width: `1240px`, horizontal padding: `2rem`
- Card border-radius: `14px`
- Button border-radius: `50px` (pill shape)
- Section padding: `6rem 0`

### Buttons

| Class | Style |
|---|---|
| `.btn-primary` | Green fill, white text, pill shape |
| `.btn-outline` | Transparent, border, pill shape — turns green on hover |
| `.btn-light` | White fill, dark green text — used on dark/green backgrounds |

---

## Page Sections (in order)

1. **Top Bar** — Green promotional strip ("Free shipping on orders over $75")
2. **Navbar** — Sticky, white background, blur backdrop. Logo centered, nav left, icons right. Mobile hamburger menu.
3. **Hero** — 3-column grid: `[Text + CTA] [Main product image] [Featured card + badge]`
4. **Products** (`#products`) — 4-column grid of product cards. Info (name, price, button) sits below the image, no hover overlay.
5. **Promo Banner** (`#collections`) — Full-width green section, text left + image right
6. **Blog / Journal** (`#blog`) — 3-column grid of blog post cards with category chips
7. **Footer** (`#about`) — 4-column grid: brand info | Shop links | Help links | Newsletter

---

## Coding Standards

- **No inline styles** unless there is no reasonable CSS alternative
- **No Tailwind** — all styles go in `App.css` or `index.css`
- **CSS variables** for all colors and fonts — never hardcode hex values in component CSS
- **No unused imports** — TypeScript strict mode is on (`"strict": true`)
- **Image fallbacks** — always provide `onError` fallbacks pointing to Unsplash URLs for placeholder images
- **Accessibility** — icon-only buttons must have `aria-label`
- **No `React` import needed** — project uses the new JSX transform (React 19)
- **Social icons** — use inline SVG, not lucide-react (deprecated icons)
- **Array-driven sections** — products and blog posts are defined as `const` arrays above the component, not hardcoded JSX

---

## Assets & Images

Local images are not committed. All product/hero images use Unsplash fallbacks via `onError`:

| Subject | Unsplash URL |
|---|---|
| Watch | `photo-1523170335258-f5ed11844a49` |
| Wallet | `photo-1627123424574-724758594e93` |
| Face Mist (bottle) | `photo-1556228578-8c89e6adf883` |
| Skincare hero | `photo-1571781926291-c477ebfd024b` |
| Gift box | `photo-1549465220-1a8b9238cd48` |
| Skincare collection | `photo-1596462502278-27bfdc403348` |
| Candle/lifestyle | `photo-1556228453-efd6c1ff04f6` |

Base URL format: `https://images.unsplash.com/[photo-id]?q=80&w=2080&auto=format&fit=crop`

---

## Reference Design

`design 1.png` in the project root is the visual reference. Key characteristics:
- Light, clean, white-dominant layout
- Sage/forest green as the only accent color
- Mix of serif headings + sans-serif body
- Airy spacing and rounded card corners
- Hero with large italic/serif headline and split-column layout
- Product cards with image top + info bottom (no hover overlays)
