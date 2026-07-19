# CSS Interview Preparation

A complete guide to CSS interview questions — from fundamentals to advanced, modern topics. Answers are written in a natural, conversational tone so you can explain the *why*, not just recite definitions. Modern CSS interviews (2025–2026) increasingly test real-world debugging and reasoning, so I've focused on decisions and trade-offs.

> How to use this file: understand the reasoning behind each answer. The follow-up question in an interview is almost always "why?" or "when would you use that?"

---

## Index

### Basic
1. [What is CSS and what are the ways to include it?](#1-what-is-css-and-what-are-the-ways-to-include-it)
2. [Explain the CSS box model.](#2-explain-the-css-box-model)
3. [What does `box-sizing: border-box` do?](#3-what-does-box-sizing-border-box-do)
4. [What are the different types of selectors?](#4-what-are-the-different-types-of-selectors)
5. [What is the difference between `margin` and `padding`?](#5-what-is-the-difference-between-margin-and-padding)
6. [What are the different `position` values?](#6-what-are-the-different-position-values)
7. [What is the difference between `display: none` and `visibility: hidden`?](#7-what-is-the-difference-between-display-none-and-visibility-hidden)
8. [What are pseudo-classes and pseudo-elements?](#8-what-are-pseudo-classes-and-pseudo-elements)
9. [What units does CSS have (px, em, rem, %, vh/vw)?](#9-what-units-does-css-have-px-em-rem--vhvw)
10. [What is the difference between inline, internal, and external CSS?](#10-what-is-the-difference-between-inline-internal-and-external-css)

### Medium
11. [How does CSS specificity work?](#11-how-does-css-specificity-work)
12. [What is the cascade and how does inheritance work?](#12-what-is-the-cascade-and-how-does-inheritance-work)
13. [Explain Flexbox and its main properties.](#13-explain-flexbox-and-its-main-properties)
14. [Explain CSS Grid and when to use it over Flexbox.](#14-explain-css-grid-and-when-to-use-it-over-flexbox)
15. [How does `z-index` and stacking context work?](#15-how-does-z-index-and-stacking-context-work)
16. [What is margin collapsing?](#16-what-is-margin-collapsing)
17. [How do you make a website responsive?](#17-how-do-you-make-a-website-responsive)
18. [What is the difference between `em` and `rem`?](#18-what-is-the-difference-between-em-and-rem)
19. [How do CSS transitions and animations work?](#19-how-do-css-transitions-and-animations-work)
20. [What are CSS custom properties (variables)?](#20-what-are-css-custom-properties-variables)

### Advanced
21. [What is a stacking context and what creates one?](#21-what-is-a-stacking-context-and-what-creates-one)
22. [How does `position: sticky` work and why does it sometimes fail?](#22-how-does-position-sticky-work-and-why-does-it-sometimes-fail)
23. [What are Container Queries and how do they differ from media queries?](#23-what-are-container-queries-and-how-do-they-differ-from-media-queries)
24. [What does the `:has()` selector do?](#24-what-does-the-has-selector-do)
25. [What is `@layer` (cascade layers)?](#25-what-is-layer-cascade-layers)
26. [What triggers reflow/repaint and how do you optimize CSS performance?](#26-what-triggers-reflowrepaint-and-how-do-you-optimize-css-performance)
27. [What are logical properties and why use them?](#27-what-are-logical-properties-and-why-use-them)
28. [Explain BEM and other CSS methodologies.](#28-explain-bem-and-other-css-methodologies)
29. [How do you center a div (all the ways)?](#29-how-do-you-center-a-div-all-the-ways)
30. [What is the difference between `rem`-based, `clamp()`, and fluid typography?](#30-what-is-the-difference-between-rem-based-clamp-and-fluid-typography)

---

## Basic

### 1. What is CSS and what are the ways to include it?

CSS (Cascading Style Sheets) is the language we use to style HTML — layout, colors, typography, spacing, animations. The "cascading" part refers to how conflicting rules are resolved based on origin, specificity, and order.

There are three ways to include it:

```html
<!-- 1. Inline (on the element) — highest priority, hard to maintain -->
<p style="color: red;">Hi</p>

<!-- 2. Internal (in a <style> in the head) -->
<style> p { color: red; } </style>

<!-- 3. External (separate .css file) — best practice, cacheable, reusable -->
<link rel="stylesheet" href="styles.css" />
```

I'd note that external stylesheets are preferred for real projects because they're cacheable and keep concerns separated.

---

### 2. Explain the CSS box model.

Every element on a page is a rectangular box made of four layers, from inside out:

1. **Content** — the actual text or image.
2. **Padding** — space *inside* the border, around the content.
3. **Border** — the edge around the padding.
4. **Margin** — space *outside* the border, separating the element from others.

```
+-----------------------------+
|         margin              |
|  +-----------------------+  |
|  |       border          |  |
|  |  +-----------------+  |  |
|  |  |    padding      |  |  |
|  |  |  +-----------+  |  |  |
|  |  |  | content   |  |  |  |
|  |  |  +-----------+  |  |  |
|  |  +-----------------+  |  |
|  +-----------------------+  |
+-----------------------------+
```

The classic gotcha: by default (`box-sizing: content-box`), `width` only sizes the content, so padding and border get *added on top*, making the element bigger than you expect. That leads perfectly into the next question.

---

### 3. What does `box-sizing: border-box` do?

`border-box` makes an element's declared `width`/`height` *include* padding and border, instead of adding them on top. So if you say `width: 200px`, the box stays 200px wide no matter how much padding or border you add.

This is so much more intuitive that almost every project resets it globally:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

In an interview I'd say this is one of the first lines I write in any stylesheet because it makes layouts predictable.

---

### 4. What are the different types of selectors?

The common ones, roughly in order of how often they're used:

```css
* { }                 /* universal */
p { }                 /* type/element */
.card { }             /* class */
#header { }           /* id */
[type="text"] { }     /* attribute */
a:hover { }           /* pseudo-class */
p::first-line { }     /* pseudo-element */

/* Combinators */
div p { }             /* descendant */
div > p { }           /* direct child */
h2 + p { }            /* adjacent sibling */
h2 ~ p { }            /* general sibling */
```

I'd add that choosing selectors well matters for maintainability — over-qualified or id-heavy selectors raise specificity and make styles hard to override later.

---

### 5. What is the difference between `margin` and `padding`?

- **Padding** is space *inside* the element, between its content and its border. It's part of the element's clickable/background area.
- **Margin** is space *outside* the element, pushing other elements away. It's transparent and not part of the element's background.

Quick way to say it: padding pushes the border *out from* the content; margin pushes *other elements away*. Also worth mentioning: vertical margins can collapse between elements, but padding never collapses.

---

### 6. What are the different `position` values?

- **`static`** — the default; element sits in normal document flow. `top`/`left` etc. do nothing.
- **`relative`** — positioned relative to its normal spot; you can nudge it with offsets, and it becomes a positioning context for absolute children.
- **`absolute`** — removed from flow, positioned relative to the nearest *positioned* ancestor (or the viewport if none).
- **`fixed`** — removed from flow, positioned relative to the viewport; stays put on scroll (sticky headers, back-to-top buttons).
- **`sticky`** — a hybrid: behaves like `relative` until you scroll past a threshold, then "sticks" like `fixed`.

```css
.parent { position: relative; }
.badge  { position: absolute; top: 0; right: 0; }
```

---

### 7. What is the difference between `display: none` and `visibility: hidden`?

- **`display: none`** removes the element entirely — it takes up *no space* and isn't in the layout. Screen readers skip it too.
- **`visibility: hidden`** hides the element visually but it *still occupies its space* — there's just a gap where it would be.

There's a third useful one: **`opacity: 0`** hides it visually, keeps its space, *and* it's still interactive (clickable) and focusable — which can be a bug or a feature depending on intent.

---

### 8. What are pseudo-classes and pseudo-elements?

- **Pseudo-classes** (single colon `:`) style an element based on its *state* or position: `:hover`, `:focus`, `:active`, `:first-child`, `:nth-child()`, `:checked`, `:disabled`.
- **Pseudo-elements** (double colon `::`) style or create a *part* of an element: `::before`, `::after`, `::first-line`, `::placeholder`, `::selection`.

```css
button:hover { background: navy; }          /* state */
.quote::before { content: "\201C"; }        /* generated content */
```

The `::before`/`::after` combo with the `content` property is a very common interview topic — you can inject decorative content without touching the HTML.

---

### 9. What units does CSS have (px, em, rem, %, vh/vw)?

I split units into **absolute** and **relative**:

- **`px`** — absolute, fixed size. Predictable but doesn't scale with user font settings.
- **`em`** — relative to the *parent's* font size (compounds when nested).
- **`rem`** — relative to the *root* (`<html>`) font size. Consistent and great for scalable typography/spacing.
- **`%`** — relative to the parent's corresponding dimension.
- **`vw`/`vh`** — 1% of viewport width/height, good for full-screen sections.
- Newer: **`vmin`/`vmax`**, and dynamic viewport units **`dvh`/`svh`/`lvh`** that handle mobile browser chrome.

Practical stance: I use `rem` for font sizes and spacing (respects user accessibility settings), `%`/`fr`/viewport units for layout, and avoid hard `px` for text.

---

### 10. What is the difference between inline, internal, and external CSS?

- **Inline** — `style` attribute on the element. Highest specificity, but not reusable and clutters markup.
- **Internal** — a `<style>` block in the document `<head>`. Scoped to that one page.
- **External** — a separate `.css` file linked via `<link>`. Reusable across pages, cacheable by the browser, and keeps content/style separate. This is the standard for production.

---

## Medium

### 11. How does CSS specificity work?

Specificity decides which rule wins when multiple rules target the same element. Think of it as a score with columns (a, b, c):

- **Inline styles** — the strongest (often represented as 1,0,0,0).
- **IDs** — the `a` column: `#id`.
- **Classes, attributes, pseudo-classes** — the `b` column: `.class`, `[type]`, `:hover`.
- **Elements and pseudo-elements** — the `c` column: `div`, `::before`.

You compare column by column, left to right. So one ID beats any number of classes. `!important` overrides everything (and should be avoided because it starts specificity wars).

```css
#nav .link { color: blue; }   /* (1,1,0) wins */
.menu .link { color: red; }   /* (0,2,0) loses */
```

The maintainability lesson I'd share: keep specificity low and flat (mostly single classes) so styles stay easy to override.

---

### 12. What is the cascade and how does inheritance work?

The **cascade** is the algorithm that resolves conflicting declarations. Order of consideration: (1) origin & importance (author vs user vs browser, and `!important`), (2) specificity, (3) source order — the last matching rule wins on a tie.

**Inheritance** is separate: some properties automatically pass from parent to child — mostly typography-related ones like `color`, `font-family`, `font-size`, `line-height`, `visibility`. Layout properties like `margin`, `padding`, `border`, and `width` do *not* inherit. You can force it with `inherit`, or reset with `initial`, `unset`, or `revert`.

---

### 13. Explain Flexbox and its main properties.

Flexbox is a **one-dimensional** layout system — it arranges items in a single row or column and distributes space along that axis. You turn on flex on the container:

```css
.container {
  display: flex;
  flex-direction: row;         /* main axis: row | column */
  justify-content: space-between; /* alignment along main axis */
  align-items: center;         /* alignment along cross axis */
  gap: 16px;                   /* spacing between items */
  flex-wrap: wrap;             /* allow wrapping */
}

.item {
  flex: 1;                     /* grow/shrink/basis shorthand */
}
```

The mental model I share: `justify-content` works along the main axis, `align-items` along the cross axis. Flexbox shines for things like navbars, toolbars, centering, and distributing items in a row.

---

### 14. Explain CSS Grid and when to use it over Flexbox.

Grid is a **two-dimensional** layout system — rows *and* columns at the same time. You define a grid on the container and place items into cells or areas.

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 3 equal columns */
  grid-template-rows: auto;
  gap: 20px;
}

/* Responsive without media queries */
.auto {
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}
```

**When to use which** (a common interview follow-up): use **Flexbox for one-dimensional** content flow (a row of buttons, a navbar) and **Grid for two-dimensional** page/section layouts (dashboards, card galleries, whole page templates). They're not competitors — I often use Grid for the overall layout and Flexbox inside individual components.

---

### 15. How does `z-index` and stacking context work?

`z-index` controls the stacking order of *positioned* elements (those with `position` other than `static`, plus flex/grid children in some cases). Higher `z-index` sits on top — but only *within the same stacking context*.

The gotcha that trips people up: `z-index` only compares elements in the same stacking context. If a parent creates a new stacking context (say, with `opacity: 0.9` or `transform`), a child's `z-index: 9999` can't escape past a sibling of that parent. That's why "my modal with z-index 9999 is still behind something" — the parent trapped it. (Full detail in the advanced section.)

---

### 16. What is margin collapsing?

When two vertical margins meet, they **collapse** into a single margin equal to the *larger* of the two — not the sum. This happens between adjacent siblings, and between a parent and its first/last child.

```css
.a { margin-bottom: 30px; }
.b { margin-top: 20px; }
/* The gap between .a and .b is 30px, NOT 50px */
```

It only affects **vertical** margins (in horizontal writing mode), and it doesn't happen for horizontal margins or for flex/grid items. Ways to prevent it: add padding/border between them, use `display: flex`/`grid`, or create a new block formatting context (`overflow: hidden` on the parent, for example).

---

### 17. How do you make a website responsive?

My checklist answer:

1. **Viewport meta tag** first: `<meta name="viewport" content="width=device-width, initial-scale=1">`.
2. **Fluid layouts** with `%`, `fr`, Flexbox, and Grid instead of fixed pixel widths.
3. **Media queries** for breakpoints, ideally *mobile-first* (`min-width`):
   ```css
   .grid { grid-template-columns: 1fr; }
   @media (min-width: 768px) {
     .grid { grid-template-columns: repeat(3, 1fr); }
   }
   ```
4. **Responsive images** with `srcset`/`sizes` and `<picture>`.
5. **Relative units** (`rem`, `clamp()`) for typography.
6. Increasingly, **container queries** so components adapt to their container, not just the viewport.

I'd stress mobile-first because it tends to produce simpler, lighter base styles that you layer complexity onto.

---

### 18. What is the difference between `em` and `rem`?

Both are relative font-based units, but the reference point differs:

- **`em`** is relative to the *font-size of the current element* (or the parent for the `font-size` property itself). Because it cascades, nested `em`s **compound** — a `1.5em` inside a `1.5em` gets big fast.
- **`rem`** is always relative to the *root* element's font size (`<html>`, default 16px). No compounding, so it's predictable.

Practical rule: `rem` for consistent global sizing (spacing, typography), `em` when you specifically want something to scale relative to its local context (like padding on a button scaling with its own font size).

---

### 19. How do CSS transitions and animations work?

**Transitions** animate a property smoothly *between two states*, usually triggered by a state change like `:hover`:

```css
.btn {
  background: teal;
  transition: background 0.3s ease, transform 0.2s;
}
.btn:hover { background: navy; transform: scale(1.05); }
```

**Animations** with `@keyframes` are more powerful — multiple steps, looping, no trigger needed:

```css
@keyframes pulse {
  0%   { opacity: 1; }
  50%  { opacity: 0.5; }
  100% { opacity: 1; }
}
.badge { animation: pulse 2s infinite ease-in-out; }
```

Performance tip worth mentioning: animate `transform` and `opacity` (they're GPU-composited and don't trigger layout), and avoid animating `width`, `height`, `top`, `left`, which cause reflow.

---

### 20. What are CSS custom properties (variables)?

Custom properties let you store reusable values, defined with `--name` and read with `var()`:

```css
:root {
  --primary: #4f46e5;
  --space: 8px;
}
.button {
  background: var(--primary);
  padding: calc(var(--space) * 2);
}
```

What makes them powerful compared to Sass variables: they're **live at runtime**, they **cascade and inherit** (so you can override them in a scope), and JavaScript can read/change them. That's the backbone of dynamic theming and dark mode:

```js
document.documentElement.style.setProperty('--primary', '#e11d48');
```

---

## Advanced

### 21. What is a stacking context and what creates one?

A stacking context is a self-contained "layer group" — elements inside it are stacked relative to *each other*, and the whole group is placed as a unit within its parent context. `z-index` values only compete within the same context.

Common things that create a new stacking context:
- The root `<html>` element.
- `position: absolute/relative` **with** a `z-index` other than `auto`.
- `position: fixed` or `sticky`.
- `opacity` less than 1.
- `transform`, `filter`, `perspective`, `clip-path`, `will-change`, `mix-blend-mode`.
- Flex/grid children with a `z-index`.

The real-world bug this explains: you set `z-index: 9999` on a dropdown but it's still hidden, because an ancestor with `transform` or `opacity` created a stacking context that traps it below a later sibling. The fix is usually to move the element out of that context or manage z-index at the right level.

---

### 22. How does `position: sticky` work and why does it sometimes fail?

`sticky` acts like `relative` until the element hits a scroll threshold you set (e.g., `top: 0`), then it "sticks" in place like `fixed` — but only *within its parent container*. Once you scroll past the parent, it un-sticks.

Common reasons it silently fails (a great debugging question):
1. **No threshold set** — you must specify `top`, `bottom`, `left`, or `right`.
2. **An ancestor has `overflow: hidden/auto/scroll`** — sticky positions relative to the nearest scroll container, so this clips it.
3. **The parent isn't tall enough** — sticky only works while there's room to scroll within the parent.
4. Missing height context on flex/grid parents in some cases.

```css
.toc { position: sticky; top: 1rem; }
```

---

### 23. What are Container Queries and how do they differ from media queries?

Media queries respond to the **viewport** size. Container queries let a component respond to the size of **its own container** — so the same component adapts correctly whether it's in a wide main area or a narrow sidebar.

```css
.card-wrapper {
  container-type: inline-size;
  container-name: card;
}

@container card (min-width: 400px) {
  .card { display: grid; grid-template-columns: 120px 1fr; }
}
```

Why it's a big deal: it makes components **truly reusable and context-aware**. Before container queries, a card had to know about the whole page layout to style itself. Now it just reacts to the space it's given — which fits perfectly with component-based frameworks. This is one of the most-asked "modern CSS" topics right now.

---

### 24. What does the `:has()` selector do?

`:has()` is the long-awaited **parent selector** — it styles an element based on what it *contains* (or what follows it). It finally lets CSS look "upward" and sideways.

```css
/* Style a card that contains an image */
.card:has(img) { padding: 0; }

/* Label turns red if its input is invalid */
label:has(+ input:invalid) { color: crimson; }

/* Form layout changes when a checkbox is checked */
form:has(#advanced:checked) .extra-options { display: block; }
```

Interview angle: it removes a huge amount of JavaScript that previously existed just to toggle parent classes based on child state. Combined with `:not()` and sibling combinators, it's remarkably powerful.

---

### 25. What is `@layer` (cascade layers)?

`@layer` lets you define explicit **priority buckets** in the cascade, so you control which styles win *independent of specificity and source order*. You declare the layer order once, and later layers always beat earlier ones — even a low-specificity rule in a later layer beats a high-specificity rule in an earlier one.

```css
@layer reset, base, components, utilities;

@layer base {
  a { color: blue; }
}
@layer utilities {
  .link-muted { color: gray; }  /* wins over base even with lower specificity */
}
```

Why it matters: it tames the "specificity wars" and `!important` overuse that plague large codebases and third-party CSS. You can, for example, put a UI library in a low-priority layer so your own utilities always override it cleanly.

---

### 26. What triggers reflow/repaint and how do you optimize CSS performance?

- **Reflow (layout)** = the browser recalculates geometry (positions/sizes). Triggered by changing `width`, `height`, `margin`, `padding`, `top`/`left`, adding/removing DOM nodes, or reading layout properties like `offsetHeight`.
- **Repaint** = redrawing pixels without changing layout (e.g., `color`, `background`, `visibility`).
- **Composite** = the cheapest — just moving existing layers around, triggered by `transform` and `opacity`.

Optimization tips I'd list:
- Animate **`transform`/`opacity`**, not layout properties.
- Batch DOM reads and writes to avoid **layout thrashing** (repeatedly reading then writing forces sync reflows).
- Use `will-change` sparingly to hint the browser to promote a layer.
- Prefer `content-visibility: auto` to skip rendering offscreen content.
- Keep selectors reasonable and avoid deeply nested, expensive descendant selectors.

---

### 27. What are logical properties and why use them?

Logical properties describe layout in terms of **content flow direction** (block/inline, start/end) rather than physical directions (top/left/right/bottom). Examples: `margin-inline`, `padding-block`, `inset-inline-start`, `border-inline-end`.

```css
/* Physical: assumes left-to-right */
.box { margin-left: 1rem; }

/* Logical: adapts to LTR, RTL, and vertical writing modes */
.box { margin-inline-start: 1rem; }
```

Why use them: for **internationalization**. In a right-to-left language like Arabic, `margin-inline-start` automatically flips to the right side, so one stylesheet works for both directions without RTL-specific overrides. It's the modern, future-proof way to write direction-agnostic CSS.

---

### 28. Explain BEM and other CSS methodologies.

These are naming/organization conventions to keep large CSS maintainable and avoid specificity conflicts.

**BEM** (Block, Element, Modifier) is the most common:

```css
.card { }                /* Block */
.card__title { }         /* Element (part of block) */
.card--featured { }      /* Modifier (variant) */
```

The idea: flat, single-class selectors with descriptive names, so specificity stays low and consistent, and you can tell an element's role from its name.

Others worth naming: **OOCSS** (separate structure from skin), **SMACSS** (categorize rules into base/layout/module/state/theme), and **utility-first** (Tailwind) where you compose small single-purpose classes in the markup. I'd mention that modern component frameworks and CSS Modules / scoped styles reduce the need for strict naming because styles are already encapsulated per component.

---

### 29. How do you center a div (all the ways)?

The eternal question — I'd show a few approaches and pick the right tool:

```css
/* 1. Flexbox — the go-to for one element */
.parent { display: flex; justify-content: center; align-items: center; }

/* 2. Grid — even shorter */
.parent { display: grid; place-items: center; }

/* 3. Absolute + transform — when you can't touch the parent's display */
.child {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
}

/* 4. Margin auto — horizontal centering of a fixed-width block */
.child { width: 300px; margin-inline: auto; }
```

I'd say Grid's `place-items: center` is my default now for perfect centering because it's one line and handles both axes.

---

### 30. What is the difference between `rem`-based, `clamp()`, and fluid typography?

- **`rem`-based sizing** gives fixed steps that scale with the root font size — accessible, but you need media queries to change sizes across breakpoints.
- **`clamp(min, preferred, max)`** creates **fluid typography** that scales smoothly with the viewport between a minimum and maximum, no media queries required:

```css
h1 {
  font-size: clamp(1.5rem, 4vw + 1rem, 3rem);
}
```

Here the text grows with the viewport (`4vw + 1rem`) but never shrinks below `1.5rem` or grows past `3rem`. The `+ 1rem` part keeps it accessible by not being purely viewport-based (pure `vw` can break zoom/accessibility). This gives you responsive text that "just works" across screen sizes — a very modern, interview-friendly technique.

---

*Happy interviewing! Pair this with `rapid-fire.md` for quick last-minute revision.*
