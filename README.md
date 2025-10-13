# mtm6302-capstone-platard25

Name: Aquaticat

Project: Capstone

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

