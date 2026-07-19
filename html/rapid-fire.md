# HTML Rapid Fire

Quick-hit facts for last-minute revision. One line each — if you can't answer in a sentence, go back to `interview-preparation.md`.

---

## Fundamentals
- **HTML** stands for HyperText Markup Language; it structures content, it is not a programming language.
- **`<!DOCTYPE html>`** triggers standards mode; omitting it triggers quirks mode.
- **Void elements** have no closing tag: `<img>`, `<br>`, `<hr>`, `<input>`, `<meta>`, `<link>`.
- **`<head>`** holds metadata; **`<body>`** holds visible content.
- **`lang` attribute** on `<html>` aids accessibility and translation.
- **`<meta charset="UTF-8">`** sets character encoding.
- **Viewport meta tag** is required for responsive mobile layouts.
- **Comments**: `<!-- like this -->`.

## Elements & Semantics
- **Block elements**: start on a new line, full width — `div`, `p`, `h1`–`h6`, `section`, `ul`.
- **Inline elements**: flow in text — `span`, `a`, `strong`, `img`, `label`.
- **Semantic tags**: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `figure`.
- **`<article>`** = self-contained; **`<section>`** = thematic group; **`<aside>`** = tangential content.
- **`<strong>`/`<em>`** carry meaning; **`<b>`/`<i>`** are purely visual.
- **`<main>`** should appear once per page.
- **`<figure>` + `<figcaption>`** pair an image/diagram with a caption.
- Only **one `<h1>`** per page ideally; never skip heading levels.

## Attributes
- **`id`** = unique; **`class`** = reusable.
- **`data-*`** = custom data, read via `element.dataset`.
- **`title`** = tooltip on hover.
- **`tabindex="0"`** makes an element focusable; `-1` removes it from tab order but allows JS focus.
- **`contenteditable`** makes an element editable inline.
- **`hidden`** hides an element (like `display: none`).

## Links & Media
- **`<a href>`** navigates; **`<link>`** declares resource relationships in `<head>`.
- **`target="_blank"`** opens new tab — always add `rel="noopener noreferrer"`.
- **`alt`** = accessibility + fallback + SEO; use `alt=""` for decorative images.
- **`loading="lazy"`** defers offscreen images/iframes.
- **`srcset` + `sizes`** = responsive images; **`<picture>`** = art direction / format fallback.
- **`<video>`/`<audio>`** support multiple `<source>` fallbacks and `controls`.
- Modern image formats: **WebP**, **AVIF**.

## Forms
- **`<form>`** attributes: `action`, `method` (GET/POST).
- **`name`** attribute is what gets submitted to the server.
- **GET** → data in URL, cacheable, for reads; **POST** → data in body, for changes/sensitive data.
- HTML5 input types: `email`, `number`, `tel`, `url`, `date`, `range`, `color`, `file`, `search`.
- Validation attributes: `required`, `pattern`, `min`/`max`, `minlength`/`maxlength`, `step`.
- **`<label for="id">`** ties a label to an input; improves clicks + a11y.
- **`<fieldset>` + `<legend>`** group related controls (e.g., radios).
- **`placeholder`** is a hint, NOT a replacement for a label.

## Scripts & Loading
- **Plain `<script>`** blocks parsing.
- **`async`** = download in parallel, run ASAP, no order guarantee — good for analytics.
- **`defer`** = download in parallel, run after parse, in order — good for app code.
- Put CSS in `<head>` (render-blocking); put/defer JS so it doesn't block parsing.
- **`<link rel="preload">`** prioritizes a critical resource; **`preconnect`** warms up a connection.

## Storage
- **localStorage** = persistent, ~5–10MB, client only.
- **sessionStorage** = per-tab, cleared on close.
- **Cookies** = ~4KB, sent with every request, can be `HttpOnly`/`Secure`.
- Use cookies for auth/session; use local/session storage for non-sensitive UI state.

## Accessibility (a11y)
- **First rule of ARIA**: don't use ARIA — prefer native elements.
- Use real `<button>`/`<a>`, not clickable `<div>`s.
- Every input needs an associated `<label>`.
- Maintain visible focus outlines; keyboard must reach all interactive elements.
- Color contrast target: **WCAG AA = 4.5:1** for normal text.
- Common ARIA: `role`, `aria-label`, `aria-hidden`, `aria-expanded`, `aria-controls`, `aria-describedby`.

## Rendering & DOM
- **Critical rendering path**: DOM + CSSOM → render tree → layout → paint → composite.
- **Reflow (layout)** recalculates positions; **repaint** redraws pixels — both are costly.
- **DOM ≠ HTML source**: browser fixes invalid markup and inserts implied tags (e.g., `<tbody>`).
- "View Source" = original HTML; DevTools Elements = live DOM.

## Advanced / Modern
- **Web Components** = Custom Elements + Shadow DOM + Templates.
- **Shadow DOM** scopes styles so they don't leak.
- **`<template>`** parses but doesn't render until cloned via JS.
- **`<slot>`** projects light-DOM content into a component.
- **Open Graph** (`og:*`) + **Twitter Card** meta tags control social share previews.
- **`<link rel="canonical">`** prevents duplicate-content SEO issues.
- **JSON-LD** structured data enables rich search results.
- Client-side-rendered pages can hurt SEO/social previews → consider SSR/SSG.

## Quick "Difference Between" Hits
- **`<div>` vs `<span>`** → block vs inline.
- **`id` vs `class`** → unique vs reusable.
- **`<b>` vs `<strong>`** → visual vs semantic importance.
- **`GET` vs `POST`** → URL/read vs body/write.
- **`localStorage` vs `sessionStorage`** → persistent vs per-tab.
- **`async` vs `defer`** → run ASAP (unordered) vs after parse (ordered).
- **standards vs quirks mode** → modern specs vs legacy box model.
