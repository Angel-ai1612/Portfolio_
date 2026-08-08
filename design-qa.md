# Design QA: Hero Name Wrapping Fix

- Source visual truth: `docs/qa/name-wrap-source.jpg`
- Desktop implementation: `docs/qa/implementation-name-fixed-desktop.png`
- Mobile implementation: `docs/qa/implementation-name-fixed-mobile.png`
- Combined comparison: `docs/qa/name-fix-desktop-comparison.jpg`
- Desktop viewport: 1422 x 742 CSS px; source 1422 x 742 px; implementation 1407 x 742 px because the browser viewport excludes its 15 px scrollbar; device scale factor 1; no density scaling applied.
- Mobile viewport: 390 x 844 CSS px; implementation 375 x 844 content px plus the browser scrollbar; device scale factor 1.
- State: light theme, hero loaded after the entrance animation, no modal open.

## Findings

No actionable P0, P1, or P2 differences remain for the requested name-layout fix.

- Fonts and typography: the Inter family, weight treatment, animated per-letter spans, and foreground colors are unchanged. The full `Mohammed Abdul Rahman` heading now occupies one row at both tested widths. Desktop computed font size is 46.65 px; mobile is 21.6 px.
- Spacing and layout rhythm: the hero copy track was widened and the desktop grid gap reduced so the unbroken name remains legible without colliding with the avatar. The rest of the hero retains its card, navigation, avatar, action, and social-dock alignment.
- Colors and visual tokens: no palette, glass, border, shadow, or background token changed.
- Image quality and asset fidelity: no imagery or decorative asset was replaced. The existing ambient layer and avatar treatment remain intact.
- Copy and content: all portfolio text is unchanged.
- Responsive behavior: desktop heading metrics are one letter row, 666 px client/scroll width, and no page-width overflow. Mobile heading metrics are one letter row, 306 px client/scroll width, so the name remains inside the card.

## Full-view comparison evidence

`docs/qa/name-fix-desktop-comparison.jpg` places the supplied 1422 x 742 source capture beside the corrected 1422 x 742 viewport. It shows the original character-by-character wrapping on the left and the corrected single-line name on the right while preserving the liquid-glass hero composition.

## Focused region evidence

No separate crop was needed because the hero heading is large and fully legible in the combined full-view comparison. Browser geometry additionally confirmed one unique top coordinate for every animated letter at desktop and mobile widths.

## Comparison history

1. Earlier P1: the heading used a viewport-driven `clamp(4rem, 12vw, 8.8rem)` size while every character was an inline block, allowing the browser to wrap inside words and splitting the name across the card.
2. Fix: made the heading `nowrap`, sized it from the hero card with container-query units, widened the copy column, and tightened the grid gap.
3. Post-fix evidence: desktop and mobile captures each show the complete name on one row; computed heading `scrollWidth` equals `clientWidth` at both breakpoints.

## Interaction and runtime checks

- `View Work` navigated to `#projects` and scrolled the project section into view.
- The `MAR` brand link returned to the hero.
- Browser console warnings/errors: none.
- Production build: passed.

## Follow-up polish

No P3 follow-up is required for this scoped fix.

final result: passed
