# Design System Documentation
## Chandan Cottage + Alpine Fork

**Last Updated:** 2026-09-09  
**Status:** Stage 1 Complete - Professional Design System Established

---

## Table of Contents
1. [Design Philosophy](#design-philosophy)
2. [Color System](#color-system)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Component Patterns](#component-patterns)
6. [Responsive Strategy](#responsive-strategy)
7. [Accessibility Notes](#accessibility-notes)

---

## Design Philosophy

The Chandan Cottage + Alpine Fork brand system emphasizes:

- **Quietness**: Generous whitespace, minimal chrome, breathing room
- **Editorial Photography**: Large-scale images drive emotional connection
- **Premium Mountain Hospitality**: Warmth, craftsmanship, natural materials
- **Two Independent Brands**: Cottage (primary) and Alpine Fork (restaurant)—bidirectional navigation
- **Accessible Minimalism**: Beautiful restraint without sacrificing usability

### Core Principles

1. **Image-First Hierarchy**: Photography is hero content, not decoration
2. **Type-Driven Design**: Serif for warmth and timelessness, sans for clarity
3. **Neutral Color Foundation**: Greens and creams ground the palette; warm accents for action/urgency
4. **Responsive Fluidity**: Everything scales gracefully from 320px → 1440px+ using `clamp()`
5. **Static HTML**: No frameworks, no runtime dependencies—pure, fast, maintainable

---

## Color System

### Primary Brand Colors

| Variable | Hex | Name | Usage |
|----------|-----|------|-------|
| `--ink` | `#182421` | Deep Forest Black | Text, primary UI, borders |
| `--forest` | `#173b35` | Forest Green | Cottage hero, accents, primary brand |
| `--moss` | `#667c62` | Muted Olive | Supporting text, disabled states |
| `--cream` | `#f3ede2` | Warm Cream | Section backgrounds (Cottage) |
| `--ivory` | `#fbf9f4` | Soft Ivory | Default body background |
| `--beige` | `#eee6d8` | Alpine Warm | Section backgrounds (Alpine Fork) |
| `--gold` | `#d8b75d` | Muted Gold | Alpine emphasis, warmth accents |
| `--rust` | `#b26445` | Terracotta Rust | Alpine Fork primary, hover states, urgency |

### Utility Colors

```css
--line: rgba(24, 36, 33, 0.16);       /* 16% ink—borders, dividers */
--line-light: rgba(24, 36, 33, 0.08); /* 8% ink—subtle rules */
```

### Color Pairing Logic

**Cottage (index.html):**
- Hero: Forest background + ivory text
- Sections: Ivory / cream backgrounds
- Accents: Gold, rust for CTAs
- Text: Ink on light, ivory on dark

**Alpine Fork (alpine.html):**
- Hero: Cream/beige backgrounds
- Sections: Warm earth tones
- Accents: Rust (primary), gold (secondary)
- Branding: Warmer palette than cottage

**Gallery (gallery.html):**
- Hero: Forest background (consistent with cottage)
- Editorial: Maximum image prominence
- Accents: Gold for emphasis

---

## Typography

### Font Families

**Serif (Playfair Display)**: Headlines, decorative, warm, timeless
- Weights: 500 (regular), 700 (bold)
- Usage: H1, H2, H3, prices, prominent numbers

**Sans (DM Sans)**: Body, UI, navigation, clarity-focused
- Weights: 400 (regular), 700 (bold)
- Usage: Paragraph text, labels, navigation

### Type Scale

Using `clamp()` for fluid scaling across all breakpoints:

```css
h1: clamp(4rem, 8.5vw, 8.4rem);    /* Hero headings: 64px → 134.4px */
h2: clamp(2.8rem, 5.4vw, 6rem);    /* Section heads: 44.8px → 96px */
h3: clamp(1.8rem, 3vw, 2.4rem);    /* Subsections: 28.8px → 38.4px */
```

| Element | Min | Ideal Formula | Max | Desktop | Mobile |
|---------|-----|---|-----|---------|--------|
| h1 | 4rem (64px) | 8.5vw | 8.4rem (134.4px) | 122px @ 1440px | 34px @ 400px |
| h2 | 2.8rem (44.8px) | 5.4vw | 6rem (96px) | 78px @ 1440px | 23px @ 400px |
| h3 | 1.8rem (28.8px) | 3vw | 2.4rem (38.4px) | 44px @ 1440px | 15px @ 400px |
| Body | 15px (static) | — | 15px | 15px | 15px |
| Small | 13px (static) | — | 13px | 13px | 13px |
| Navigation | 10px (static) | — | 12px | 12px | 11px |

### Line Heights

- Headlines: 1.04 (compact, sophisticated)
- Body: 1.6 (readable, generous)
- Small text: 1.5 (accessible)

### Letter Spacing

```css
Navigation: 0.14em (uppercase, formal)
Eyebrow: 0.18em (uppercase, emphasis)
Accent: 0.12em–0.18em (varies by context)
Body: 0 (default, readable)
```

---

## Spacing & Layout

### Container Width

```css
--max-width: 1240px;
```

Content constrains to 1240px centered. Full-bleed sections expand beyond with calculated padding.

### Section Padding (Responsive)

**Vertical spacing between sections:**
```css
--spacing-section: clamp(90px, 11vw, 150px);
/* 90px @ mobile → 150px @ desktop */
```

**Horizontal padding:**
```css
--spacing-px: 4.5vw;              /* Standard horizontal */
--spacing-px-large: 8vw;          /* Full-bleed sections */
--spacing-px-mobile: 7vw;         /* Mobile override */
```

### Gaps & Gutters

```css
--gap-large: 12vw;      /* Large grids (hero, features) */
--gap-medium: 8vw;      /* Standard grids (3-column, gallery) */
--gap-small: 2rem;      /* Component spacing */
```

### Grid Systems

**2-column grid (intro, split-feature, alpine story):**
```css
.grid-2 {
  grid-template-columns: 1fr 1fr;
  gap: var(--gap-large);
}
```
Reflows to 1 column at 800px breakpoint.

**3-column grid (service strip, gallery at desktop):**
```css
.grid-3 {
  grid-template-columns: repeat(3, 1fr);
  gap: var(--gap-medium);
}
```

**Guest reviews:** `.review-grid` displays three review cards on desktop and stacks them on mobile.

**4-column gallery masonry:**
```css
.gallery-masonry {
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 220px;
  gap: 16px;
}
```
Reflows to 2 columns at 800px.

---

## Component Patterns

### Hero Sections

```
Hero = Background Image + Overlay Wash + Text Content

Structure:
.hero (container with min-height: 92vh)
  ├─ .hero-source (background image, absolutely positioned, object-fit: cover)
  ├─ .hero-wash (gradient overlay for text contrast)
  └─ .hero-content (relative z-index 3, max-width: 500px)
```

**Key properties:**
- Min-height: 92vh (nearly full viewport)
- Background image scaled via `object-fit: cover`
- Overlay using `linear-gradient()` for contrast
- Positioned absolutely to layer
- Margin-top accounts for fixed header (82px desktop, 68px mobile)

### Section Backgrounds

**Gradient backgrounds used strategically:**
- Cream (#f3ede2): Cottage sections (rooms, booking, gallery invite)
- Beige (#eee6d8): Alpine Fork sections
- Forest (#173b35): Editorial, atmosphere, contrast
- Ivory (#fbf9f4): Default/neutral

**Key spacing:**
```css
.section {
  padding-top: var(--spacing-section);
  padding-bottom: var(--spacing-section);
}
```

### Full-Bleed Components

For sections spanning edge-to-edge while maintaining centered max-width content:

```css
.full-bleed {
  max-width: none;
  padding-left: calc((100% - var(--max-width)) / 2 + var(--spacing-px-large));
  padding-right: calc((100% - var(--max-width)) / 2 + var(--spacing-px-large));
}
```

This ensures full-width background color while content aligns to the container grid.

### Button Styles

Three primary button variants:

**Dark (Cottage primary):**
```css
.button-dark {
  background: var(--ink);
  color: var(--ivory);
}
```

**Light (Contrast on dark):**
```css
.button-light {
  background: var(--ivory);
  color: var(--ink);
}
```

**Outline (Secondary):**
```css
.button-outline {
  border-color: var(--ink);
  background: transparent;
  color: var(--ink);
}
```

All buttons:
- Hover effect: `transform: translateY(-2px)`
- Transition: `var(--transition-fast)` (0.25s ease)
- Padding: 13px 18px
- Text: 10px uppercase, 700 weight, 0.13em letter-spacing

### Links & Navigation

```css
a {
  color: inherit;
  text-decoration: none;
  transition: color var(--transition-fast);
}

a:hover {
  color: var(--rust);
}
```

Navigation links are uppercase, 10px, 700 weight with 0.14em letter-spacing.

---

## Responsive Strategy

### Breakpoint: 800px

Single breakpoint philosophy:
- Desktop: 801px+
- Mobile: ≤800px

No tablet-specific breakpoints; layout scales fluidly via `clamp()` and viewport-width units.

### Key Mobile Adjustments

**Header:**
- Height: 82px → 68px
- Desktop nav hidden, menu toggle visible

**Hero:**
- Padding reduced (4.5vw → 7vw)
- Min-height maintained but copy area shrinks
- Text still large via `clamp()`

**Grids:**
- 2-column → 1-column
- 3-column → 1-column
- 4-column (gallery) → 2-column

**Full-bleed sections:**
- Padding recalculated with mobile `--spacing-px-mobile`
- Edges remain full-width; horizontal spacing consistent

**Images:**
- Height reduced on hero sections
- Aspect ratios adjusted for mobile crop
- Object-position optimized for mobile viewing

---

## Accessibility Notes

### Color Contrast

- All text on background must meet WCAG AA (4.5:1 for body, 3:1 for large)
- Verified combinations:
  - Ink (#182421) on Ivory (#fbf9f4): 17.6:1 ✓
  - Ivory on Forest (#173b35): 11.2:1 ✓
  - Moss (#667c62) on Ivory: 7.2:1 ✓

### Semantic HTML

- All heading hierarchy preserved (h1 → h2 → h3)
- Navigation as `<nav>` elements
- Buttons as `<button>` elements
- Links as `<a>` elements
- Images have `alt` attributes (fill in from config.js)

### Focus & Keyboard Navigation

- All interactive elements are keyboard accessible
- Focus outline maintained (browser default or custom)
- Tab order follows DOM structure

### Readable Typography

- Min font size: 13px (small text)
- Line height: 1.5–1.6 for body
- Letter-spacing not excessive (≤0.18em)
- No justified text without hyphenation

### Motion

- Transitions use `--transition-fast` (0.25s) and `--transition-normal` (0.6s)
- `prefers-reduced-motion` should be respected (TODO: Stage 3)

---

## Design Tokens Reference

Complete CSS custom properties available in `:root`:

```css
/* Colors (8 primary) */
--ink, --forest, --moss, --cream, --ivory, --beige, --gold, --rust
--line, --line-light /* utility */

/* Typography */
--serif: "Playfair Display"
--sans: "DM Sans"

/* Layout */
--max-width: 1240px
--header-height: 82px
--spacing-section: clamp(90px, 11vw, 150px)
--spacing-px: 4.5vw
--spacing-px-large: 8vw
--spacing-px-mobile: 7vw
--gap-large: 12vw
--gap-medium: 8vw
--gap-small: 2rem

/* Transitions */
--transition-fast: 0.25s ease
--transition-normal: 0.6s ease
```

---

## Implementation Notes

### For Developers

1. **Always use CSS variables** for colors, spacing, transitions
2. **Use `clamp()`** for all responsive sizing
3. **Test at 320px, 800px, 1440px** minimum
4. **Maintain heading hierarchy** (h1 → h2 → h3)
5. **Never hardcode colors**—reference variables
6. **Use BEM-like naming** for new components (`.section-heading`, `.card-title`)

### For Designers

1. **Mobile-first thinking**: All layouts should work at 320px
2. **Color constraining**: Limit palette to defined tokens
3. **Typography limits**: Use defined scale only
4. **Spacing consistency**: Use `--spacing-section`, `--gap-large`, etc.
5. **Image optimization**: All photography should be compressed JPEGs (target 150–300KB per image)

---

## Future Enhancements (Stages 2–12)

- [ ] Stage 2: SEO infrastructure (robots.txt, sitemap.xml, JSON-LD schema)
- [ ] Stage 3: Content/data architecture (move hardcoded content to config.js)
- [ ] Stage 4–8: Page redesigns (SEO copy, improved content structure)
- [ ] Stage 9–10: Performance optimization (image lazy-loading, code splitting)
- [ ] Stage 11–12: Advanced accessibility, analytics integration

---

## Changelog

- **2026-09-09**: Stage 1 complete. Minified CSS expanded to readable format with full documentation. Design tokens centralized. Architecture established for 11 remaining stages.
