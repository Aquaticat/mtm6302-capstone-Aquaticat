# NASA APOD Browser

MTM6302 capstone, fall 2025.
A small web app for browsing NASA's Astronomy Picture of the Day (APOD):
it shows one picture at a time,
loads any day the data covers,
and keeps your favorites across reloads.

## What it does

- Opens on a random day's picture,
  skipping days already in your favorites.
- Shows the picture,
  its title and a one-paragraph summary;
  the summary expands into the full description
  (`details` and `summary`, no line clamping),
  and the picture opens full size in a dialog.
- A date field loads any other day.
- The heart button moves the current picture into Favorites and loads a new random day;
  on a favorite,
  the same button removes it.
- Favorites survive a reload:
  the list is saved to `localStorage` as its own HTML,
  so no JSON step sits between the page and the store.

## How the data works

NASA's APOD API was down while this was built,
so the app talks to a stand-in:

- `apod/feed.rss` is APOD's official RSS feed.
- `apod/feed.rss to feed.json.ts` turns it into `apod/feed.jsonl`,
  one entry per line
  (date, title, summary, alt text, description, image URLs).
- `apod/serveJsonl.ts` is a Bun and Elysia server on port 10001
  that answers APOD-style requests by date.
  For a day it does not have,
  it answers 404 with the list of available dates,
  which the app uses to pick its first day.

## Branches

The assignment came in parts,
and each part is a branch:

- `part-1`: the repository and its README.
- `part-2`: the mockup (`mockup.png`, `mockup.pdf`):
  the Inter typeface,
  everything tinted blue to feel like space.
- `part-3`: the static prototype in HTML and CSS:
  its own CSS reset,
  responsive type with `min()`,
  owl spacing (`* + *`),
  and a full-bleed rule made with `scale`.
- `part-4`: the working app (`script.js`) and the APOD stand-in;
  its README lists what was learned along the way.
- `slides`: everything in `part-4` plus `slides/index.html`,
  the technical presentation.

`main` holds only this README.

## How to run

From the `part-4` or `slides` branch:

1.  Install [proto](https://moonrepo.dev/proto).
2.  Run `proto install` (Bun, Node.js and pnpm, as listed in `.prototools`).
3.  Run `pnpm install`.
4.  Run `pnpm run serveJsonl` in the background.
5.  Run `pnpm run prod` and open the URL it prints.

## Credits

- Pictures and text: NASA's [Astronomy Picture of the Day](https://apod.nasa.gov/apod/).
- Typeface: [Inter](https://rsms.me/inter),
  under the SIL Open Font License 1.1.
- Development image: Titan's glint seen by NASA's Cassini spacecraft
  (`images/TitanGlint_cassini_960.jpg`).
