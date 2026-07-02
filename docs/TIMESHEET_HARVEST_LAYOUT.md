# Timesheet UI Guidance — nobboo — Harvest

This document defines the implementation-ready, token-driven UI layout and component rules for the **Timesheet – nobboo – Harvest** dashboard application. Every design and implementation decision must align with the tokens and patterns described below to ensure WCAG 2.2 AA accessibility, visual alignment, and performance.

---

## 1. Context and Goals

### Design Intent
> Establish a high-density, keyboard-first grid interface for entering, tracking, and editing professional project time logs with immediate visual feedback, maintaining absolute contrast compliance and strict alignment to the Muoto typography system.

### Scope
- **Product Surface**: Responsive dashboard web application.
- **Target Audience**: Authenticated users (employees) and operations/workspace admins.
- **Primary Page Densities**:
  - Buttons: 48
  - Links: 42
  - Inputs: 9
  - Lists: 9
  - Navigation: 4
  - Cards: 1
  - Tables: 1

---

## 2. Design Tokens and Foundations

All styles must map directly to these tokens. Raw HEX values or inline arbitrary pixel offsets are prohibited in implementation.

### A. Typography Tokens
- `font.family.primary = Muoto`
- `font.family.stack = Muoto, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
- `font.size.base = 15px`
- `font.weight.base = 400`
- `font.lineHeight.base = 21px`

#### Size Scale
- `font.size.xs = 13px` (Helper text, secondary meta, captions)
- `font.size.sm = 15px` (Body text, buttons, form inputs, table data)
- `font.size.md = 18px` (Section headers, card title, values)

### B. Color Tokens (Light / Dark Mode Adaptive)
| Token Name | Token Role / Use-Case | Value | Contrast Compliance Check (vs Background) |
|---|---|---|---|
| `color.text.primary` | High-emphasis body, labels, headers | `#1d1e1c` | 4.5:1 vs `color.surface.muted` |
| `color.text.secondary`| Medium-emphasis description text | `#343533` | 4.5:1 vs `color.surface.muted` |
| `color.text.inverse` | Subtle captions, deactivated labels | `#616261` | 4.5:1 vs `color.surface.muted` |
| `color.surface.muted` | Baseline background container/card | `#ffffff` | N/A (Source canvas) |
| `color.surface.base` | Secondary surface/base background | `#000000` | N/A |
| `color.surface.raised` | Primary actions background, active pills | `#fa5d00` | 4.5:1 vs `#ffffff` text |
| `color.surface.strong` | Highlight banner background, active focus | `#ffe7d9` | 4.5:1 vs `#1d1e1c` text |
| `color.border.muted` | Component separation lines, grid borders | `rgba(29, 30, 28, 0.7)` | 3:1 contrast against surface |

*Note: For the token `color.border.muted`, the primary definition resolves to a solid border fallback on platforms that do not support transparency.*

### C. Spacing Tokens
- `space.1 = 2px` (Tight padding, internal button icon spacing)
- `space.2 = 4px` (Form label-to-input gap, bullet lists gap)
- `space.3 = 8px` (Cell padding, inner card content margins)
- `space.4 = 16px` (Outer column margins, form field separation)
- `space.5 = 24px` (Main grid gap, section-to-section block breaks)

### D. Geometry and Motion Tokens
- `radius.xs = 4px` (Checkboxes, small status badges)
- `radius.sm = 8px` (Input fields, buttons, drop menus)
- `radius.md = 32px` (Rounded toggle pills, main action layout)
- `shadow.1 = rgba(0, 0, 0, 0.04) 0px 2px 2px 0px` (Low elevations)
- `shadow.2 = rgba(29, 30, 28, 0.04) 0px 2px 2px 0px` (Mid elevations, hovers)
- `motion.duration.instant = 150ms` (Hover color shifts)
- `motion.duration.fast = 200ms` (Sliding indicators, drawers)

---

## 3. Component-Level Rules

### I. Button Component
- **Anatomy**: Left Icon (optional) + Text + Right Icon (optional) + Container.
- **Spacing**: `h-9` total height, `px-3` side padding, `gap-2` child spacing.
- **Typography**: `font.size.sm`, `font.weight.base`.

#### States
- **Default**: Container: Transparent border, `color.surface.raised` bg; Text: `color.surface.muted` (`#ffffff`).
- **Hover**: Container: Background lightens by 10% or moves to hover hue; Shadow: `shadow.2`. Transition duration: `motion.duration.instant`.
- **Focus-Visible**: Border: Solid outline `color.surface.base` 2px offset; Background: `color.surface.raised`.
- **Active**: Background: Darker shade of orange; Scale down slightly (98%).
- **Disabled**: Background: `color.text.inverse` at 30% opacity; Text: `color.text.inverse`; Cursor: `not-allowed`.
- **Loading**: Text invisible; Centered spinner using `color.surface.muted` spins infinitely.
- **Error**: Border: Solid red; Text: `color.text.primary`.

---

### II. Input Field Component
- **Anatomy**: Label + Input Wrapper + Input Element + Helper Text/Error message.
- **Spacing**: Label to input: `space.2`, Inner padding: `py-2 px-3`, Input height: `h-10`.
- **Typography**: Label: `font.size.xs`, Input: `font.size.sm`.

#### States
- **Default**: Border: `color.border.muted`; Background: `color.surface.muted`; Text: `color.text.primary`.
- **Hover**: Border: `color.surface.raised`; Shadow: `shadow.1`.
- **Focus-Visible**: Outline: `color.surface.raised` (2px thickness); Shadow: `shadow.2`.
- **Active**: Border: `color.surface.raised`; Background: `color.surface.muted`.
- **Disabled**: Background: `color.text.inverse` at 10% opacity; Text: `color.text.inverse`; Cursor: `not-allowed`.
- **Loading**: Spinner icon inside right element boundary.
- **Error**: Border: Red (min 4.5:1 contrast); Helper Text: Red; `aria-invalid="true"`.

---

### III. Navigation list
- **Anatomy**: Horizontal/Vertical layout of Navigation Items.
- **Spacing**: Item spacing: `space.3`.

#### States
- **Default**: Text: `color.text.secondary`.
- **Hover**: Text: `color.text.primary`; Background highlight: `color.surface.strong`.
- **Active / Selected**: Indicator pill: `color.surface.raised` underline/bar; Text: `color.text.primary`.

---

### IV. Tables (Grid View)
- **Anatomy**: Header (`th`) + Data row (`tr`) + Grid lines (`td`).
- **Spacing**: Header cell padding: `py-3 px-4`, Data cell padding: `py-2.5 px-4`.
- **Typography**: Header text: `font.size.xs` bold, Row text: `font.size.sm`.

#### Layout and Overflow
- **Long Content**: Overflow must text-truncate with ellipses (`...`). Title hover attribute must exist.
- **Responsive**: Horizontal scroll with sticky left column (e.g. project name) if screen width is below 768px.
- **Empty State**: Render full height placeholder containing: icon + description text (`font.size.sm`) + CTA button centered.

---

## 4. Accessibility Requirements and Testable Acceptance Criteria

All implementations must meet the WCAG 2.2 AA rules below:

### Keyboard Interactions
1. Every interactive control must be reachable using the `TAB` and `Shift+TAB` keys.
2. Form selects and custom dropdown options must support selection via `ARROW_KEYS` and `ENTER`/`SPACE`.
3. Pressing `ESC` must immediately close any active popovers, overlays, or modal triggers.

### Focus Indicators
1. Focus indicators must never be hidden or omitted.
2. The focus ring must have a minimum contrast ratio of 3:1 against the surrounding background.
3. Use `:focus-visible` to prevent keyboard focus rings from appearing during pointer (click) events.

### Contrast Constraints
1. Standard text (`font.size.sm`, `font.size.xs`) must maintain a minimum contrast ratio of 4.5:1 against the container background.
2. Large text (`font.size.md` and above) must maintain a minimum contrast ratio of 3:1 against the background.

| Test Case | Interaction Method | Expected Outcome | Pass/Fail Criteria |
|---|---|---|---|
| Focus Navigation | Keyboard `TAB` | Focus outline wraps inputs sequentially | **PASS**: Visible outline present. **FAIL**: Outline hidden. |
| Submit Action | Keyboard `ENTER` | Triggers form submit | **PASS**: Form posts. **FAIL**: Focus lost. |
| Contrast Check | Visual inspection / Color picker | Contrast on orange buttons | **PASS**: Text `#ffffff` is readable. **FAIL**: Contrast < 4.5:1. |

---

## 5. Content and Tone Standards

### Tone of Voice
- **Concise**: Say it with as few words as possible.
- **Confident**: Present options clearly.
- **Implementation-Focused**: Use exact terminology (e.g., "Submit time card" instead of "Click here").

### Content Guidelines
- **Labels**: Buttons and link elements must describe the target action. Generic phrases like "Go", "Click", "More" are prohibited.
- **Error Messages**: Write descriptive solutions, not cryptic error codes (e.g., "Email address must contain @ symbol").

#### Examples
- ❌ *Incorrect (Low accessibility / Generic)*: "Click here to see more info."
- ✅ *Correct (Accessible / Actionable)*: "View full project timesheet breakdown."

---

## 6. Anti-Patterns and Prohibited Actions

- **No Custom Colors**: Teams must not declare raw hex parameters inside component declarations. Always bind to custom tokens.
- **No Hidden Outlines**: `:focus { outline: none; }` is strictly prohibited unless accompanied by a visible custom focus ring override.
- **No Hardcoded Row Heights**: Do not restrict row layout container dimensions. Cells must wrap text or truncate dynamically based on width constraints.
- **No Nested Clickable Areas**: Buttons must not live inside table cell wrappers that are themselves clickable row actions.

---

## 7. QA Checklist

Before checking in code, verify:
- [ ] Every button, input, and link has all 7 documented states (Default, Hover, Focus-Visible, Active, Disabled, Loading, Error).
- [ ] No hardcoded HEX values remain in styles or components.
- [ ] Contrast ratio for all text elements is verified to be $\ge 4.5:1$ using a screen color contrast analyzer.
- [ ] Layout scales properly down to 320px viewport without clipping data or buttons.
- [ ] Keyboard navigation flows logically from top-to-bottom and left-to-right.
- [ ] Test suite includes mock screen-reader labels and verifies focus-ring placement.
- [ ] All code errors are cleanly reported in a user-facing helper text field, not just in console outputs.
