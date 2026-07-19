# HTML Interview Preparation

A complete guide to HTML interview questions — from fundamentals to advanced topics. Answers are written in a natural, conversational tone so you can explain them comfortably in an interview instead of reciting definitions.

> How to use this file: read the answer, then say it out loud in your own words. Interviewers care far more about *understanding* than *memorization*.

---

## Index

### Basic
1. [What is HTML and how does the browser use it?](#1-what-is-html-and-how-does-the-browser-use-it)
2. [What is the difference between HTML elements, tags, and attributes?](#2-what-is-the-difference-between-html-elements-tags-and-attributes)
3. [What does the DOCTYPE declaration do?](#3-what-does-the-doctype-declaration-do)
4. [What is the difference between block-level and inline elements?](#4-what-is-the-difference-between-block-level-and-inline-elements)
5. [What is the difference between `id` and `class`?](#5-what-is-the-difference-between-id-and-class)
6. [What are semantic elements and why do they matter?](#6-what-are-semantic-elements-and-why-do-they-matter)
7. [How do you create links and what does the `target` attribute do?](#7-how-do-you-create-links-and-what-does-the-target-attribute-do)
8. [What is the difference between `<b>`/`<i>` and `<strong>`/`<em>`?](#8-what-is-the-difference-between-bi-and-strongem)
9. [How do images work and why is the `alt` attribute important?](#9-how-do-images-work-and-why-is-the-alt-attribute-important)
10. [What is the basic structure of an HTML document?](#10-what-is-the-basic-structure-of-an-html-document)

### Medium
11. [What is the difference between `<div>` and `<span>`?](#11-what-is-the-difference-between-div-and-span)
12. [How do forms work and what are the key input types?](#12-how-do-forms-work-and-what-are-the-key-input-types)
13. [What is the difference between `GET` and `POST` in forms?](#13-what-is-the-difference-between-get-and-post-in-forms)
14. [What is the difference between `localStorage`, `sessionStorage`, and cookies?](#14-what-is-the-difference-between-localstorage-sessionstorage-and-cookies)
15. [What are `data-*` attributes?](#15-what-are-data--attributes)
16. [What is the difference between `<script>`, `<script async>`, and `<script defer>`?](#16-what-is-the-difference-between-script-script-async-and-script-defer)
17. [How do you make an accessible form?](#17-how-do-you-make-an-accessible-form)
18. [What is the difference between `<section>`, `<article>`, `<aside>`, and `<div>`?](#18-what-is-the-difference-between-section-article-aside-and-div)
19. [How do you embed audio and video, and what about responsive images?](#19-how-do-you-embed-audio-and-video-and-what-about-responsive-images)
20. [What is the difference between `<link>` and `<a>`?](#20-what-is-the-difference-between-link-and-a)

### Advanced
21. [How does the browser parse HTML and build the DOM (critical rendering path)?](#21-how-does-the-browser-parse-html-and-build-the-dom-critical-rendering-path)
22. [What is the difference between the DOM and the HTML source?](#22-what-is-the-difference-between-the-dom-and-the-html-source)
23. [What is ARIA and when should you use it?](#23-what-is-aria-and-when-should-you-use-it)
24. [What are Web Components and the Shadow DOM?](#24-what-are-web-components-and-the-shadow-dom)
25. [How do you optimize HTML for performance and SEO?](#25-how-do-you-optimize-html-for-performance-and-seo)
26. [What is the difference between quirks mode and standards mode?](#26-what-is-the-difference-between-quirks-mode-and-standards-mode)
27. [How does the `<template>` element and slots work?](#27-how-does-the-template-element-and-slots-work)
28. [What are `rel="noopener"` and `rel="noreferrer"` and why do they matter?](#28-what-are-relnoopener-and-relnoreferrer-and-why-do-they-matter)
29. [How do you handle metadata for social sharing (Open Graph / Twitter Cards)?](#29-how-do-you-handle-metadata-for-social-sharing-open-graph--twitter-cards)
30. [What are common accessibility mistakes and how do you fix them?](#30-what-are-common-accessibility-mistakes-and-how-do-you-fix-them)

---

## Basic

### 1. What is HTML and how does the browser use it?

HTML (HyperText Markup Language) is the standard markup language for building web pages. It isn't a programming language — there's no logic or loops. Instead, it describes the *structure and meaning* of content using elements like headings, paragraphs, lists, and links.

When I explain this in an interview, I like to frame it as three layers working together: HTML is the **structure** (the skeleton), CSS is the **presentation** (the skin and clothes), and JavaScript is the **behavior** (the muscles). The browser reads the HTML top to bottom, builds a tree called the DOM, applies CSS, runs JavaScript, and paints pixels on screen.

---

### 2. What is the difference between HTML elements, tags, and attributes?

These get used interchangeably, but they're distinct:

- A **tag** is the markup token itself, like `<p>` (opening) and `</p>` (closing).
- An **element** is the whole thing — the opening tag, the content, and the closing tag together.
- An **attribute** is extra information on the opening tag that configures the element.

```html
<!-- <a> is the element. <a> and </a> are tags. href and target are attributes. -->
<a href="https://example.com" target="_blank">Visit site</a>
```

Some elements are "void" (self-closing) and have no content or closing tag, like `<img>`, `<br>`, and `<input>`.

---

### 3. What does the DOCTYPE declaration do?

`<!DOCTYPE html>` tells the browser to render the page in **standards mode** using the latest HTML spec. It's the very first line of an HTML document.

The honest short version I'd give: it's a leftover from the old days when there were multiple HTML/XHTML versions with complex doctypes. Today we just use the simple `<!DOCTYPE html>`. If you *omit* it, the browser falls into **quirks mode**, where it emulates old, buggy behavior for backward compatibility — and your layout can break in subtle ways (especially the box model).

---

### 4. What is the difference between block-level and inline elements?

- **Block-level** elements start on a new line and take up the full available width. Examples: `<div>`, `<p>`, `<h1>`, `<section>`, `<ul>`. You can set width/height and vertical margins on them.
- **Inline** elements flow within the text and only take up as much width as their content. Examples: `<span>`, `<a>`, `<strong>`, `<img>`. Setting width/height and top/bottom margins on them generally has no effect.

There's also **inline-block**, which flows inline like text but lets you set width/height like a block. Worth mentioning that this is a *default display* behavior — CSS can change any element's `display` value.

---

### 5. What is the difference between `id` and `class`?

- An `id` must be **unique** on the page and identifies a single element. Selector: `#header`.
- A `class` can be **reused** across many elements for shared styling or grouping. Selector: `.card`.

In practice: use classes for styling (they're reusable and have lower specificity, which keeps CSS maintainable), and reserve ids for things like fragment links (`#section-2`), JavaScript hooks, or `label`/`for` associations. In an interview I'd add that ids have higher CSS specificity, so overusing them makes styles harder to override.

---

### 6. What are semantic elements and why do they matter?

Semantic elements describe the *meaning* of their content, not just how it looks. Examples: `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`.

Compare `<div class="header">` versus `<header>` — they can look identical, but the semantic one communicates intent. Why it matters:

1. **Accessibility** — screen readers use these landmarks to let users jump around the page.
2. **SEO** — search engines understand your content structure better.
3. **Maintainability** — the markup reads like a document outline, so other developers understand it faster.

```html
<header>Site logo and nav</header>
<main>
  <article>
    <h1>Blog post title</h1>
    <p>Content...</p>
  </article>
  <aside>Related links</aside>
</main>
<footer>Copyright</footer>
```

---

### 7. How do you create links and what does the `target` attribute do?

Links are made with the anchor element `<a>` and its `href` attribute.

```html
<a href="/about">Internal link</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">External, new tab</a>
<a href="#pricing">Jump to section on same page</a>
<a href="mailto:hi@example.com">Send email</a>
<a href="tel:+123456789">Call</a>
```

`target="_blank"` opens the link in a new tab. When you do this, always add `rel="noopener noreferrer"` for security and privacy (more on that in the advanced section).

---

### 8. What is the difference between `<b>`/`<i>` and `<strong>`/`<em>`?

Visually they look the same (bold and italic), but semantically they're different:

- `<b>` and `<i>` are **purely presentational** — bold/italic with no added meaning.
- `<strong>` conveys **strong importance**, and `<em>` conveys **emphasis** (stress). Screen readers may change tone for these.

Rule of thumb: if the text is genuinely important or emphasized, use `<strong>`/`<em>`. If you just want the visual style with no meaning, you'd typically use CSS (`font-weight`, `font-style`) rather than `<b>`/`<i>`.

---

### 9. How do images work and why is the `alt` attribute important?

Images use the void element `<img>` with a `src` and an `alt`:

```html
<img src="/logo.png" alt="Acme Corp logo" width="120" height="40" />
```

The `alt` text is critical:

1. **Accessibility** — screen readers read it aloud for visually impaired users.
2. **Fallback** — it shows if the image fails to load.
3. **SEO** — search engines index it.

One nuance interviewers like: for purely *decorative* images, use an empty `alt=""` so screen readers skip them. Also, setting `width` and `height` helps the browser reserve space and reduces layout shift (CLS).

---

### 10. What is the basic structure of an HTML document?

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Title</title>
  </head>
  <body>
    <h1>Hello world</h1>
  </body>
</html>
```

Key points I'd call out: `lang="en"` helps accessibility and translation tools; `<meta charset="UTF-8">` ensures correct character encoding; and the viewport meta tag is essential for responsive design on mobile.

---

## Medium

### 11. What is the difference between `<div>` and `<span>`?

Both are generic, non-semantic containers, but:

- `<div>` is **block-level** — used to group larger chunks or sections for layout.
- `<span>` is **inline** — used to wrap a small piece of text or inline content, often to style part of a sentence.

```html
<p>The price is <span class="highlight">$49</span> today only.</p>
<div class="card">...</div>
```

I'd emphasize: reach for a semantic element first (`<section>`, `<article>`, etc.). Use `<div>`/`<span>` only when there's genuinely no meaning to convey — they're the "no semantic value" fallback.

---

### 12. How do forms work and what are the key input types?

A `<form>` collects user input and can submit it to a server. The `action` is where it goes, and `method` is how (`GET` or `POST`).

```html
<form action="/signup" method="post">
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required />

  <label for="pwd">Password</label>
  <input type="password" id="pwd" name="password" minlength="8" required />

  <button type="submit">Sign up</button>
</form>
```

HTML5 added many input types that give free validation and better mobile keyboards: `email`, `number`, `tel`, `url`, `date`, `range`, `color`, `search`, `file`. Useful attributes: `required`, `pattern`, `min`/`max`, `placeholder`, `autocomplete`, `readonly`, and `disabled`.

The key detail interviewers look for: the `name` attribute is what actually gets sent to the server — without it, the field's value is ignored.

---

### 13. What is the difference between `GET` and `POST` in forms?

- **GET** appends the form data to the URL as query parameters (`?email=...`). It's visible, bookmarkable, cached, and limited in length. Good for searches and idempotent requests where you're just *reading* data.
- **POST** sends the data in the request body. It's not visible in the URL, has no practical size limit, and isn't cached. Use it for anything that *changes state* or contains sensitive data (login, sign-up, payments).

Quick way to remember: GET is for *getting* data, POST is for *submitting* data that changes something.

---

### 14. What is the difference between `localStorage`, `sessionStorage`, and cookies?

All three store data on the client, but differ in lifetime, size, and how they travel:

| Feature | localStorage | sessionStorage | Cookies |
|---|---|---|---|
| Lifetime | Until manually cleared | Until tab closes | Set expiry (or session) |
| Capacity | ~5–10 MB | ~5 MB | ~4 KB |
| Sent to server | No | No | Yes, on every request |
| Access | JS only | JS only | JS + server (unless HttpOnly) |

In an interview I'd add the *why*: cookies are automatically attached to every HTTP request, which makes them right for auth tokens/session ids (especially `HttpOnly` + `Secure` cookies), but bad for large data because they add weight to every request. `localStorage`/`sessionStorage` are simple key-value stores that stay on the client and are great for UI state or caching non-sensitive data.

---

### 15. What are `data-*` attributes?

Custom attributes that let you attach private data to elements without abusing classes or ids. They must start with `data-`.

```html
<button data-product-id="42" data-in-stock="true">Add to cart</button>
```

You read them in JavaScript via the `dataset` property (camelCased):

```js
const btn = document.querySelector('button');
console.log(btn.dataset.productId); // "42"
console.log(btn.dataset.inStock);   // "true"
```

They're handy for passing configuration from server-rendered HTML to JS, or for hooks in testing (`data-testid`).

---

### 16. What is the difference between `<script>`, `<script async>`, and `<script defer>`?

This is about *when* the browser downloads and runs a script relative to HTML parsing:

- **Plain `<script>`**: parsing pauses, the script downloads and executes, then parsing resumes. This blocks rendering.
- **`async`**: downloads in parallel with parsing, then executes as soon as it's ready — which can interrupt parsing. Execution order among async scripts is *not* guaranteed. Good for independent scripts like analytics.
- **`defer`**: downloads in parallel, but waits to execute until after the HTML is fully parsed, and runs scripts in order. Best for scripts that depend on the DOM.

```html
<script src="analytics.js" async></script>
<script src="app.js" defer></script>
```

Rule of thumb: use `defer` for your app code, `async` for independent third-party scripts.

---

### 17. How do you make an accessible form?

A few practical rules I always follow:

1. **Associate labels with inputs** using `for`/`id`, so clicking the label focuses the field and screen readers announce it.
2. **Group related fields** with `<fieldset>` and `<legend>` (e.g., radio button groups).
3. **Communicate errors** with text, not just color, and link them with `aria-describedby`.
4. Mark required fields with the `required` attribute (and visually).
5. Use the correct `type` so mobile shows the right keyboard.

```html
<fieldset>
  <legend>Notification preference</legend>
  <input type="radio" id="opt-email" name="notify" value="email" />
  <label for="opt-email">Email</label>
  <input type="radio" id="opt-sms" name="notify" value="sms" />
  <label for="opt-sms">SMS</label>
</fieldset>
```

---

### 18. What is the difference between `<section>`, `<article>`, `<aside>`, and `<div>`?

- **`<article>`** — a self-contained, independently distributable piece of content. If it would make sense on its own (a blog post, a news story, a product card, a comment), it's an article.
- **`<section>`** — a thematic grouping of content, typically with a heading. Think of chapters within a document.
- **`<aside>`** — content tangentially related to the main content: sidebars, pull quotes, ad units, related links.
- **`<div>`** — no semantic meaning; a generic box for styling/layout when nothing else fits.

A good test I mention: "Would this content make sense syndicated on its own?" → `<article>`. "Is this just a grouping under a heading?" → `<section>`.

---

### 19. How do you embed audio and video, and what about responsive images?

Audio and video use dedicated elements with multiple `<source>` fallbacks:

```html
<video controls width="640" poster="thumb.jpg">
  <source src="clip.webm" type="video/webm" />
  <source src="clip.mp4" type="video/mp4" />
  Your browser doesn't support video.
</video>
```

For responsive images, `srcset` and `sizes` let the browser pick the best file for the screen, and `<picture>` allows art direction or format fallbacks:

```html
<img src="small.jpg"
     srcset="small.jpg 480w, large.jpg 1080w"
     sizes="(max-width: 600px) 480px, 1080px"
     alt="Landscape" />

<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="Hero" />
</picture>
```

This saves bandwidth and improves performance by not shipping huge images to small screens.

---

### 20. What is the difference between `<link>` and `<a>`?

They sound similar but do totally different jobs:

- **`<link>`** goes in the `<head>` and defines a *relationship* between the document and an external resource — most commonly a stylesheet, but also icons, preloads, and canonical URLs. It's not clickable.
- **`<a>`** (anchor) is the clickable hyperlink in the `<body>` that navigates the user somewhere.

```html
<head>
  <link rel="stylesheet" href="styles.css" />
  <link rel="icon" href="favicon.ico" />
</head>
<body>
  <a href="/contact">Contact us</a>
</body>
```

---

## Advanced

### 21. How does the browser parse HTML and build the DOM (critical rendering path)?

This is a favorite deep-dive question. The rough pipeline:

1. **HTML → DOM**: the browser parses HTML into the DOM tree.
2. **CSS → CSSOM**: it parses CSS into the CSSOM tree.
3. **Render tree**: DOM + CSSOM combine into a render tree of visible nodes.
4. **Layout (reflow)**: the browser computes the exact size and position of each node.
5. **Paint**: it fills in pixels (colors, text, images).
6. **Composite**: layers are drawn to the screen in the right order.

The key insight for interviews: **CSS is render-blocking** and **synchronous JavaScript is parser-blocking**. A `<script>` in the middle of the body pauses DOM construction. That's why we put CSS in the head, defer non-critical JS, and minimize render-blocking resources to improve metrics like First Contentful Paint.

---

### 22. What is the difference between the DOM and the HTML source?

The HTML source is the raw text you write. The **DOM** is the live, in-memory object tree the browser builds from it — and they can differ:

- The browser **fixes invalid markup** (e.g., auto-closing unclosed tags, moving stray content).
- It **inserts implied elements** like `<tbody>` inside tables even if you didn't write them.
- **JavaScript mutates the DOM** at runtime, so what you see in DevTools may not match "View Source."

So "View Source" shows the original HTML; the DevTools Elements panel shows the *current* DOM. This distinction matters when debugging why a selector isn't matching.

---

### 23. What is ARIA and when should you use it?

ARIA (Accessible Rich Internet Applications) is a set of attributes — `role`, `aria-label`, `aria-hidden`, `aria-expanded`, etc. — that add accessibility semantics when native HTML can't express them, typically for custom widgets like tabs, modals, and comboboxes.

The single most important principle, and the thing interviewers want to hear: **the first rule of ARIA is don't use ARIA**. If a native element exists (`<button>`, `<nav>`, `<input type="checkbox">`), use it — you get keyboard support and semantics for free. Reach for ARIA only when you're building something HTML has no element for.

```html
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>
```

A classic mistake to mention: putting `role="button"` on a `<div>` and forgetting to add keyboard handling and focus — whereas a real `<button>` handles all of that automatically.

---

### 24. What are Web Components and the Shadow DOM?

Web Components are a browser-native way to build reusable, encapsulated custom elements. They rest on three pillars:

1. **Custom Elements** — define your own tags via `customElements.define()`.
2. **Shadow DOM** — an encapsulated subtree with *scoped* styles and markup that don't leak in or out.
3. **HTML Templates** — `<template>` and `<slot>` for reusable, inert markup.

```js
class MyCard extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>p { color: teal; }</style><p><slot></slot></p>`;
  }
}
customElements.define('my-card', MyCard);
```

```html
<my-card>Hello from the light DOM</my-card>
```

The big win is **style encapsulation** — CSS inside the shadow DOM won't clash with the rest of the page, which is why design systems and libraries love them.

---

### 25. How do you optimize HTML for performance and SEO?

I'd group my answer into a few buckets:

**Performance**
- Use `defer`/`async` on scripts and keep critical CSS inline/small.
- Use `<link rel="preload">` for critical fonts/assets and `preconnect` for third-party origins.
- Add `width`/`height` (or `aspect-ratio`) to media to prevent layout shift (CLS).
- Use `loading="lazy"` on below-the-fold images and iframes.
- Serve modern image formats (WebP/AVIF) via `srcset`/`<picture>`.

**SEO**
- One meaningful `<h1>` per page and a logical heading hierarchy.
- Descriptive `<title>` and `<meta name="description">`.
- Semantic landmarks so crawlers understand structure.
- `<link rel="canonical">` to avoid duplicate-content issues.
- Descriptive `alt` text and clean, readable URLs.
- Structured data (JSON-LD) for rich results.

---

### 26. What is the difference between quirks mode and standards mode?

The browser has rendering modes for backward compatibility:

- **Standards mode** — triggered by `<!DOCTYPE html>`. The browser follows modern specs.
- **Quirks mode** — triggered when the doctype is missing/malformed. The browser emulates 1990s behavior to keep old sites working.
- **Almost standards mode** — a tiny middle ground, mainly differing in how it handles line-height in table cells with images.

The most cited difference is the **box model**: in quirks mode, old versions treated `width` as including padding and border (like `box-sizing: border-box`), which throws off layouts written for the modern content-box default. Bottom line: always include the doctype.

---

### 27. How does the `<template>` element and slots work?

`<template>` holds HTML that the browser **parses but does not render** — it's inert until you clone it with JavaScript. It's perfect for repeating markup (list rows, cards) without building strings.

```html
<template id="row">
  <li class="user"><span class="name"></span></li>
</template>

<script>
  const tpl = document.getElementById('row');
  const clone = tpl.content.cloneNode(true);
  clone.querySelector('.name').textContent = 'Ravi';
  document.querySelector('ul').appendChild(clone);
</script>
```

`<slot>` is used inside a Shadow DOM as a placeholder where the component's "light DOM" children get projected — that's how Web Components let consumers pass in custom content.

---

### 28. What are `rel="noopener"` and `rel="noreferrer"` and why do they matter?

When you open a link with `target="_blank"`, the new page can access the original page via `window.opener`. A malicious site could exploit this to redirect your original tab to a phishing page — this is called **tabnabbing**.

- **`rel="noopener"`** severs that `window.opener` link, closing the security hole (and it can also improve performance since the new tab runs in its own process).
- **`rel="noreferrer"`** does the same *and* strips the `Referer` header so the destination doesn't learn where the user came from.

```html
<a href="https://external.com" target="_blank" rel="noopener noreferrer">Open</a>
```

Good to note: modern browsers now imply `noopener` for `target="_blank"` by default, but it's still best practice to be explicit.

---

### 29. How do you handle metadata for social sharing (Open Graph / Twitter Cards)?

When a link is shared on social platforms, they read `<meta>` tags to build the preview card. **Open Graph** (originally from Facebook) is the most widely supported:

```html
<meta property="og:title" content="My Article Title" />
<meta property="og:description" content="A short summary." />
<meta property="og:image" content="https://site.com/preview.jpg" />
<meta property="og:url" content="https://site.com/article" />
<meta property="og:type" content="article" />

<meta name="twitter:card" content="summary_large_image" />
```

The interview-worthy nuance: these tags are read by *crawlers*, so if your app is client-side rendered, the crawler may see an empty page. That's a big reason SSR/SSG (e.g., Next.js) matters for shareable, SEO-friendly pages.

---

### 30. What are common accessibility mistakes and how do you fix them?

A strong closing answer that shows real-world experience:

1. **Missing `alt` text** → add descriptive alt, or `alt=""` for decorative images.
2. **Clickable `<div>`s** → use real `<button>`/`<a>` so keyboard and screen readers work.
3. **Poor color contrast** → meet WCAG AA (4.5:1 for normal text).
4. **No keyboard support** → everything interactive must be reachable and operable with Tab/Enter/Space, with a visible focus outline (don't `outline: none` without a replacement).
5. **Skipped heading levels** → keep a logical `h1 → h2 → h3` order.
6. **Unlabeled form fields** → associate `<label>` with every input.
7. **Icon-only buttons with no accessible name** → add `aria-label`.
8. **Missing `lang` attribute** → set `<html lang="en">`.

The mindset I'd convey: accessibility isn't a feature you bolt on at the end — using semantic HTML correctly gets you 90% of the way there for free.

---

*Happy interviewing! Pair this with `rapid-fire.md` for quick last-minute revision.*
