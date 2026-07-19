# CSS Rapid Fire

Quick-hit facts for last-minute revision. One line each — if you can't answer in a sentence, revisit `interview-preparation.md`.

---

## Fundamentals
- **CSS** = Cascading Style Sheets; cascade resolves conflicts by origin, specificity, source order.
- **Three ways to add CSS**: inline, internal (`<style>`), external (`<link>` — preferred).
- **Box model** (inside → out): content → padding → border → margin.
- **`box-sizing: border-box`** makes width/height include padding + border.
- **`margin`** = space outside; **`padding`** = space inside.
- Only **vertical margins collapse**; padding never collapses.

## Selectors & Specificity
- Selector types: universal `*`, type, class `.`, id `#`, attribute `[]`, pseudo.
- Combinators: descendant (space), child `>`, adjacent sibling `+`, general sibling `~`.
- **Specificity order**: inline > id > class/attr/pseudo-class > element.
- One **id** beats any number of **classes**.
- **`!important`** overrides everything — avoid it.
- Keep specificity **low and flat** for maintainability.

## Cascade & Inheritance
- **Inherited** properties: mostly typography — `color`, `font-*`, `line-height`, `visibility`.
- **Not inherited**: `margin`, `padding`, `border`, `width`, `background`.
- Reset keywords: `inherit`, `initial`, `unset`, `revert`.

## Units
- **`px`** = absolute; **`em`** = relative to element/parent font-size (compounds).
- **`rem`** = relative to root font-size (no compounding).
- **`%`** = relative to parent dimension.
- **`vw`/`vh`** = 1% of viewport width/height; **`dvh`/`svh`/`lvh`** handle mobile chrome.
- Use `rem` for type/spacing, viewport units + `fr` for layout.

## Positioning
- **`static`** = default; **`relative`** = nudge from normal spot + positioning context.
- **`absolute`** = relative to nearest positioned ancestor; **`fixed`** = relative to viewport.
- **`sticky`** = relative until scroll threshold, then sticks within parent.
- **`z-index`** only works on positioned elements and within the same stacking context.

## Display & Visibility
- **`display: none`** = removed from layout (no space).
- **`visibility: hidden`** = hidden but keeps space.
- **`opacity: 0`** = invisible, keeps space, still clickable/focusable.
- Display types: `block`, `inline`, `inline-block`, `flex`, `grid`, `none`.

## Flexbox
- **1D layout** (row or column).
- Container: `display: flex`, `flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `gap`.
- **`justify-content`** = main axis; **`align-items`** = cross axis.
- Items: `flex-grow`, `flex-shrink`, `flex-basis` (shorthand `flex`), `align-self`, `order`.
- Best for: navbars, toolbars, rows of items, centering.

## CSS Grid
- **2D layout** (rows + columns).
- `grid-template-columns/rows`, `gap`, `grid-template-areas`, `place-items`.
- **`fr`** unit = fraction of free space; `repeat()`, `minmax()`, `auto-fit`/`auto-fill`.
- Responsive without media queries: `repeat(auto-fit, minmax(240px, 1fr))`.
- Grid for page/section layout; Flexbox inside components.

## Pseudo-classes / elements
- **Pseudo-class** (`:`) = state/position: `:hover`, `:focus`, `:nth-child()`, `:checked`, `:not()`.
- **Pseudo-element** (`::`) = part of element: `::before`, `::after`, `::placeholder`, `::selection`.
- `::before`/`::after` need the `content` property to render.

## Transitions & Animations
- **Transition** = animate between two states (needs a trigger like `:hover`).
- **Animation** + `@keyframes` = multi-step, loopable, no trigger needed.
- Animate **`transform`/`opacity`** (GPU, no reflow); avoid animating `width`/`top`/`left`.
- `animation` shorthand: name, duration, timing-function, delay, iteration-count, direction.

## Custom Properties (Variables)
- Define with `--name`, read with `var(--name)`.
- **Live at runtime**, cascade + inherit, readable/writable from JS.
- Backbone of theming and dark mode.
- Differ from Sass vars (compile-time, static).

## Responsive Design
- Always include the **viewport meta tag**.
- **Mobile-first** = `min-width` media queries.
- Fluid layouts with `%`, `fr`, Flexbox, Grid.
- **`clamp(min, preferred, max)`** = fluid typography without media queries.
- **Container queries** = respond to container size, not viewport.

## Stacking Context (creators)
- Root element, positioned + `z-index`, `position: fixed/sticky`.
- `opacity < 1`, `transform`, `filter`, `will-change`, `clip-path`, `mix-blend-mode`.
- A parent's stacking context can trap a child's high `z-index`.

## Performance
- **Reflow** = recalc layout (expensive); **repaint** = redraw pixels; **composite** = cheapest.
- Layout-triggering props: `width`, `height`, `top`, `left`, `margin`.
- Avoid **layout thrashing** (interleaved read/write of layout props).
- `content-visibility: auto` skips offscreen rendering; use `will-change` sparingly.

## Modern CSS (hot topics)
- **`:has()`** = parent/relational selector (finally!).
- **Container queries** = `container-type` + `@container`.
- **`@layer`** = cascade layers to control priority beyond specificity.
- **Logical properties** = `margin-inline`, `padding-block` — RTL/i18n friendly.
- **`clamp()`, `min()`, `max()`** = responsive sizing math.
- **`aspect-ratio`** = maintain width:height ratio, prevents layout shift.
- **`gap`** now works in Flexbox too (not just Grid).
- **Nesting** and **`:is()`/`:where()`** simplify selectors (`:where()` has 0 specificity).

## Methodologies
- **BEM**: `.block__element--modifier` — flat, low specificity.
- **OOCSS**: separate structure from skin.
- **SMACSS**: base / layout / module / state / theme.
- **Utility-first** (Tailwind): compose small single-purpose classes.

## Centering a div (cheat)
- Flexbox: `display: flex; justify-content: center; align-items: center;`
- Grid: `display: grid; place-items: center;`
- Absolute: `top:50%; left:50%; transform: translate(-50%,-50%);`
- Horizontal block: `margin-inline: auto;`

## Quick "Difference Between" Hits
- **`em` vs `rem`** → parent font-size (compounds) vs root font-size.
- **`visibility: hidden` vs `display: none`** → keeps space vs removes it.
- **Flexbox vs Grid** → 1D vs 2D.
- **`relative` vs `absolute`** → nudge in flow vs removed from flow.
- **media query vs container query** → viewport vs container size.
- **transition vs animation** → two states + trigger vs multi-step keyframes.
- **`:where()` vs `:is()`** → same matching, but `:where()` has zero specificity.
