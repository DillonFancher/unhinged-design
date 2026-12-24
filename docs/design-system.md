# Design system

This kit recreates Dillon Fancher’s Agent Gateway **visual language**, not the application behind it. The name for the aesthetic is **neon-brutalist glassmorphism on a void**: a near-black violet field, saturated ambient light, translucent cards, brutal display type, and state communicated as colored light plus words.

## The theory

- **Void first.** `#050008` is black with a violet whisper, so the accents bloom instead of clipping against pure black.
- **Atmosphere before content.** Magenta, cyan, and acid-lime radial fields sit over a violet sweep. A 42px blueprint grid and 4px CRT scanlines add texture without becoming content.
- **Glass with a hairline.** Cards are translucent violet with an 18px blur and `saturate(1.25)`. Their border reads as a magenta → cyan → acid masked ring, not a heavy box outline.
- **Type is the loud part.** System sans is enough: uppercase, 850–950 weight, negative tracking, compressed line-height, and hard magenta/cyan text ghosts. Micro-labels reverse that recipe with small type and wide tracking.
- **Light is state.** A status has a word, glyph, border, tint, and matching glow. Color never does the entire accessibility job.
- **Charts stay disciplined.** Data uses the muted categorical palette (`--viz-cat-*`), not the brighter UI neons. “Other” uses `--viz-neutral` and italic muted text.

## Literal public recipe

The values below are the public visual source recipe. They are also present as copyable declarations in `css/unhinged.css`.

```css
:root {
  --void: #050008;
  --void-2: #0b0617;
  --ink: #f8edff;
  --muted: #b8a7c8;
  --acid: #d7ff2f;
  --hot: #ff2bd6;
  --plasma: #7c3cff;
  --cyan: #00f5ff;
  --ember: #ff7a18;
  --card: rgba(16, 8, 30, 0.78);
  --card-strong: rgba(31, 13, 52, 0.92);
  --card-border: rgba(255, 255, 255, 0.16);
  --success: #83ff6a; --success-bg: rgba(36, 255, 94, 0.14);
  --error: #ff5c8a; --error-bg: rgba(255, 43, 105, 0.16);
  --warning: #ffd166;
  --shadow: 0 28px 90px rgba(0, 0, 0, 0.5), 0 0 45px rgba(255, 43, 214, 0.1);
  --radius: 1.35rem;
}
```

The full token block adds the five muted chart categoricals and their glow partners, status colors, latency colors, chart surface, hairline, and neutral bucket. The deliberate distinction is teal `#00a9b0` for data versus electric cyan `#00f5ff` for UI; olive `#87a300` for data versus acid `#d7ff2f` for brand state.

```css
body {
  background:
    radial-gradient(circle at 12% 6%, rgba(255, 43, 214, 0.38), transparent 26rem),
    radial-gradient(circle at 82% 18%, rgba(0, 245, 255, 0.28), transparent 24rem),
    radial-gradient(circle at 48% 94%, rgba(215, 255, 47, 0.22), transparent 28rem),
    linear-gradient(135deg, #050008 0%, #12061f 46%, #030009 100%);
}

.ud-shell {
  width: min(1240px, calc(100% - 2rem));
  margin: 0 auto;
}
```

The fixed `body::before` layer uses 42px lines at `0.28` opacity and fades to transparent at 85%. The fixed `body::after` layer uses 4px scanlines at `0.14` opacity with `mix-blend-mode: screen`. Both are pointer-transparent and remain behind the shell.

```css
.ud-card {
  border: 1px solid var(--card-border);
  border-radius: var(--radius);
  background: linear-gradient(135deg, rgba(255,255,255,.08), transparent 32%), var(--card);
  box-shadow: var(--shadow);
  backdrop-filter: blur(18px) saturate(1.25);
}
```

The card’s `::before` is a 1px padded gradient ring at `0.46` opacity, removed from the content box with `mask-composite: exclude`; `::after` is a rotated 28° white sheen. A normal border and opaque-enough card remain in place as the fallback when masks or backdrop filters are unsupported.

Display headings use `clamp(3.1rem, 8vw, 7.6rem)`, `line-height: .76`, `letter-spacing: -.1em`, and this signature shadow:

```css
text-shadow: 5px 0 0 rgba(255,43,214,.9),
  -4px 0 0 rgba(0,245,255,.8), 0 0 42px rgba(255,255,255,.24);
```

A page gets one `.ud-label` acid eyebrow. Labels are `0.72rem`, weight `950`, uppercase, and tracked at `0.22em`. Body copy stays `--muted`. Buttons use the hot → plasma → cyan gradient; recessed inputs get an acid focus bloom; active range pills get an acid border and glow.

## Standalone adaptations

The source interface used application-specific dashboard markup, data, and chart runtime. This kit intentionally adapts that recipe for a portable static file:

- `.ud-*` namespacing keeps copied components from colliding with a host page. Baseline `html`, `body`, and focus rules establish the atmosphere and can be scoped by a host if needed.
- The gallery uses CSS bars and a conic-gradient donut, so there is no chart library, canvas, JSON island, backend, or network request.
- The optional `js/demo.js` only copies a clearly fictional markup snippet and reports success. Everything else works without JavaScript, including the native checkbox and semantic links.
- The source’s dense grid-table becomes a smaller horizontally scrollable CSS grid. The wrapper is keyboard-focusable and the mobile breakpoint hides only the share column, never the content.
- Every heading remains one text node. The RGB split is `text-shadow`, so assistive technology does not receive duplicated visual ghosts.
- `backdrop-filter`, masking, `color-mix()`, and blend modes are enhancements. Solid/translucent backgrounds, a regular border, and visible text remain the fallback. The stylesheet includes `-webkit-` mask/backdrop declarations for common browser variants.
- Motion follows the source timing scale (mostly 160ms), while `prefers-reduced-motion: reduce` removes transitions and animation duration. Focus rings are acid, 3px, and offset.

## Signal

Signal is a second theme in `css/signal.css`. It keeps the `.ud-*` classes and token names, so a page switches by linking it in place of `css/unhinged.css`. The gallery previews it at `index.html?theme=signal`. Everything above this heading describes the default theme only.

The idea in one line: **bright cues, quiet surfaces, and a separate palette reserved for data.**

- **Dark only.** `color-scheme: dark`, system sans for text, system monospace for code and numbers that need to align. No web fonts.
- **Quiet surfaces.** Flat blue-black layers with little contrast between them. No gradients, glass, grid, or scanlines. Shadows are a 1px inner top highlight at 2 percent white plus a short, soft drop.
- **Inputs read as inputs.** Field borders are noticeably lighter than card borders.
- **Cues are rationed.** Acid is the primary button, the focus ring, the active pill, and the hover border. The other four cues are for the occasional badge or key number, not decoration.
- **Data has its own colours.** Charts use `--viz-cat-*`, slightly desaturated, each with a lighter `--viz-glow-*` companion for hover. A series never shares a colour with a button.
- **Status is a word plus a tint.** Each status colour has a dark tinted background for pills and banners; lights and dots always sit next to a label.

```css
:root {
  color-scheme: dark;
  /* surfaces */
  --void: #080b12;
  --void-2: #101621;
  --card: #111923;
  --card-strong: #192332;
  --card-border: #354052;
  --field: #0c101b;
  --field-border: #707d93;
  /* text */
  --ink: #f4f8ff;
  --ink-soft: #c5d0e0;
  --muted: #a7b5ca;
  --on-accent: #181323;
  /* bright cues */
  --acid: #e1ff43;
  --hot: #ff80d5;
  --plasma: #cbb4ff;
  --cyan: #26f5f2;
  --ember: #ff995c;
  /* status */
  --success: #80e3be; --success-bg: #15332f;
  --error: #ff97aa; --error-bg: #3c202e;
  --warning: #ffd088; --warning-bg: #352a21;
  /* data */
  --viz-cat-1: #4ed7d1; --viz-cat-2: #b296fa; --viz-cat-3: #ffac72;
  --viz-cat-4: #ec87be; --viz-cat-5: #91b0ff;
  --viz-glow-1: #69ece1; --viz-glow-2: #cfb4ff; --viz-glow-3: #ffbf88;
  --viz-glow-4: #f49ed2; --viz-glow-5: #a7c5ff;
  --viz-neutral: #8892a7;
  --viz-grid-hairline: rgba(167, 197, 255, 0.14);
}
```

Shape and rhythm:

- Cards use `--radius: 0.875rem`, controls `--radius-control: 0.55rem`, pills are fully round.
- Type is fluid: `--text-xs` and `--text-sm` cover 0.78rem to 0.875rem, `--text-base` sits just under 1rem, and headings scale with `clamp()` up to `--text-display` at 2.5rem to 3.75rem.
- Spacing is an eight-step fluid scale, `--space-1` (about 0.3rem) to `--space-8` (up to 8rem). `--gap` between cards also scales with the viewport.
- Reading width is capped at `--measure: 65ch`.
- Transitions run at `--speed: 160ms` and are removed under `prefers-reduced-motion: reduce`.
- Hover and `:focus-visible` on interactive elements change the border to acid; the focus ring is acid, 2px, and offset.

Contrast, measured with the WCAG formula: ink, soft, and muted text are at least 7.6:1 on every surface; the dark plum text on the acid button is 16.1:1; status text on its tinted background is at least 7.1:1; field borders are at least 3.8:1 against the surfaces around them; data colours are at least 5:1 on card surfaces. Card borders are deliberately low contrast and are not relied on to convey anything.

Signal adds a few classes the default theme does not style: `.ud-status--unknown`, `.ud-badge` and its cue modifiers, `.ud-light` with `--ok`, `--warning`, `--error`, and `--unknown`, and `.ud-metric--key` for the one number that matters. The default theme's `.ud-panel--tilt-*` modifiers have no effect in Signal.
