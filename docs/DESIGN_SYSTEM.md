# Kathavachak Design System Guide

This project implements a **Three-Layer Design Token Bridge** to separate brand primitives from semantic rules and layout styling. This architecture makes it incredibly easy to experiment with colors, typography, layout dimensions, and responsiveness without searching through individual component files.

---

## 🏗️ The 3-Layer Token Architecture

```
Layer 1: Primitive Tokens (tokens.css)
   ├── Pure values (hex colors, font stacks, spacing values)
   └── Namespace: --kv-*
        ↓
Layer 2: Semantic Tokens (index.css)
   ├── Mode-aware mappings (light vs. dark)
   └── Mapped to standard properties (e.g., --primary, --background)
        ↓
Layer 3: Tailwind Bindings (index.css @theme)
   └── Exposed to utility classes (e.g., bg-primary, text-foreground, font-display)
```

---

## 🎨 Layer 1: Primitives (`src/styles/tokens.css`)

This is the **single source of truth** for brand-specific styles. If you change a value here, it propagates everywhere.

### Changing Brand Colors
Look for the `--kv-amber-*` (primary), `--kv-brown-*` (secondary), and `--kv-neutral-*` scales:
```css
/* Update hex colors to change the primitives */
--kv-amber-500: #f99c1e; /* Current primary color */
--kv-brown-600: #7b4007; /* Current secondary color */
```

### Changing Fonts
Update font stacks for UI, marketing, editorial headings, or monospace environments:
```css
--kv-font-sans:      var(--font-inter, 'Inter'), 'system-ui', sans-serif;
--kv-font-marketing: var(--font-manrope, 'Manrope'), 'system-ui', sans-serif;
--kv-font-editorial: var(--font-playfair, 'Playfair Display'), 'Georgia', serif;
--kv-font-mono:      var(--font-geist-mono, 'Geist Mono'), monospace;
```

### Changing Radii & Border Widths
Adjust border corners globally:
```css
--kv-radius-sm: 0.5rem;    /* 8px */
--kv-radius-md: 0.75rem;   /* 12px (used for standard cards) */
--kv-radius-lg: 0.875rem;  /* 14px */
```

---

## 🌓 Layer 2: Semantic Mapping (`src/index.css`)

This file handles **Light & Dark mode transitions** and links primitives to layout contexts.

### Theme Mappings
Modify how colors behave in light vs. dark mode. Add custom components or semantic states here:

```css
:root {
  /* Light mode states */
  --background:         var(--kv-neutral-0);     /* #ffffff */
  --foreground:         var(--kv-neutral-700);   /* #2e2e2e */
  --primary:            var(--kv-amber-500);     /* Primary brand */
}

.dark {
  /* Dark mode states */
  --background:         var(--kv-dark-bg-container); /* #141414 */
  --foreground:         #dcdcdc;                     /* Light grey */
  --primary:            var(--kv-amber-dark-500);    /* Adjusted dark-mode primary */
}
```

---

## ⚡ Layer 3: Tailwind bindings (`src/index.css @theme`)

Tailwind 4 uses `@theme inline` directly in CSS. We bridge the semantic custom variables here so they autocomplete and compile cleanly:

```css
@theme inline {
  --color-background:         var(--background);
  --color-foreground:         var(--foreground);
  --color-primary:            var(--primary);
  
  /* Brand aliases */
  --color-brand:              var(--brand-primary);
  --color-brand-secondary:    var(--brand-secondary);
}
```

---

## 🚀 Best Practices for UI Experimentation

1. **Never use hardcoded Hex colors in components.**
   - ❌ *Don't do:* `<div className="bg-[#f99c1e]">`
   - ✅ *Do:* `<div className="bg-primary">` or `<div className="bg-brand">`

2. **Keep utility rules semantic.**
   - Let `--border` handle the border color. If you need a softer border, add a semantic utility (e.g. `--border-muted: var(--kv-neutral-150)`) inside `index.css` and use `border-border-muted`.

3. **Check transitions & micro-interactions.**
   - Use standard duration/ease values defined in `tokens.css`:
     - Transition classes: `transition-all duration-200 ease-out`
     - Global variables: `var(--kv-duration-fast)`, `var(--kv-ease-out)`
