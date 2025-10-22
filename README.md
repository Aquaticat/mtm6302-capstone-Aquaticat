# mtm6302-capstone-platard25

Name: Aquaticat

Project: Capstone

## How to run

1. Install [proto](https://moonrepo.dev/proto)

1. Run `proto install`

1. Run `pnpm install`.

1. Run `pnpm run serveJsonl` in the background.

1. Run `pnpm run prod` and check its output for the url.

## mockup

See ![png](mockup.png) and ![pdf](mockup.pdf).

### report

Using Inter typeface under OFL (free, OSS).

Inter includes all necessary icons by itself.

Everything is tinted blue to look more like "space".

## part 3 prototype report

1.  Create assets folder to store used fonts: [Inter](https://rsms.me/inter) under [SIL Open Font License 1.1](https://raw.githubusercontent.com/rsms/inter/v4.1/LICENSE.txt)

2.  Create images folder to store used images in dev: TitanGlint.jpg

3.  Create index.html from template `!`.

4.  Add reference to style.css in index.html.

5.  Go to style.css, add my own css reset, define font, colors, rudimentary styles.

6.  Go back to index.html, add current card.

7.  Use details/summary instead of line-clamp to ensure interactivity - this took a few attempts and was a minor challenge.

    1.  Use `::after` to create ellipsis.

    2.  Divide content into summary and other.

8.  Use owl `* + *` to add spacing

9.  Use `min()` to make sure font sizes are responsive. This was a minor challenge.

    1.  Wanted to use `clamp` at first but realized there's no need. Need to investigate more why popular fluid type systems use `clamp`.

    2.  Took a few tries to find the best min value. Need to build my own design system to avoid doing this for every project.

10. Use `scale` to create `fullBleed` hr.

11. Copypaste current card to favorites twice.

## part 4 report

1.  Turns out I was shooting myself in the foot with fullBleed hr. They do create paint overflow although there's no layout overflow.

    Fixed by adding `contain: paint` to parent container.

2.  Used official rss and transformed it to jsonc and started a Elysia server to fake the now-down api.

    Comparing to official api, added "availableDates" return on 404.

3.  Not having TypeScript, only JSDoc is pain.

4.  Deterministic random is essential for development.

5.  Pick random item from array apparently isn't built-in.

6.  Event listeners are not cloned by default.

    Waiting for Baseline support for Atomic move.

7.  Browsers add max-width and max-height to popovers by default, making them impossible to go full bleed with center, unless you somehow figure it out and override them.
