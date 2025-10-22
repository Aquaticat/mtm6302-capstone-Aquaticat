/**
 * Takes a `feed.rss` from the same dir, produced a `feed.jsonl` in the same dir.
 *
 * `feed.jsonl` follows the format:
 * ```jsonl
 * {
 * "date":"2022-03-27",
 * "summary": "What are these gigantic blue arcs near the Andromeda Galaxy (M31)?\n\nDiscovered in 2022 by amateur astronomers, the faint arcs -- dubbed\nSDSO 1\n-- span nearly the same angular size as M31 itself",
 * "alt": "The Andromeda Galaxy is shown just right of center,\nwhile some unusual blue arcs appear to its left.",
 * "explanation":"Why would the surface of Titan light up with a blinding flash? The reason: a sunglint from liquid seas.  Saturn's moon Titan has numerous smooth lakes of methane that, when the angle is right, reflect sunlight as if they were mirrors.  Pictured here in false-color, the robotic Cassini spacecraft that orbited Saturn from 2004 to 2017 imaged the cloud-covered Titan in 2014 in different bands of cloud-piercing infrared light.  This specular reflection was so bright it saturated one of Cassini's infrared cameras. Although the sunglint was annoying -- it was also useful.  The reflecting regions confirm that northern Titan houses a wide and complex array of seas with a geometry that indicates periods of significant evaporation.  During its numerous passes of our Solar System's most mysterious moon, Cassini has revealed Titan to be a world with active weather -- including times when it rains a liquefied version of natural gas.",
 * "hdurl":"https://apod.nasa.gov/apod/image/2203/TitanGlint_cassini_2002.jpg",
 * "media_type":"image",
 * "service_version":"v1",
 * "title":"Titan Seas Reflect Sunlight",
 * "url":"https://apod.nasa.gov/apod/image/2203/TitanGlint_cassini_960.jpg"
 * }
 * {
 * ...
 * ```
 *
 * Whenever a field isn't found in source, ignore the field and continue on.
 */

import {readFile, writeFile} from 'node:fs/promises';

// https://github.com/macieklamberski/feedsmith/
import {parseRssFeed} from 'feedsmith';

const feedDotRss = await readFile(`${import.meta.dirname}/feed.rss`, 'utf8');

const rssFeed = parseRssFeed(feedDotRss);

if (!rssFeed.items) {
	throw new Error(`unexpected no items in ${rssFeed}`);
}

const jsonlLines: string[] = [];

const explanationMarker = 'Explanation: </b>\n';

const altStartMarker = ' alt=\"';

const altEndMarker = '\nPlease see the explanation for more detailed information.\"';

type JsonlEntry = {
  date?: string;
  summary?: string;
  alt?: string;
  description?: string;
  hdurl?: string;
  url?: string;
  title?: string;
};

for (const item of rssFeed.items) {
  console.log(item);
  /*
  {
    title: "Blue Arcs Toward Andromeda",
    link: "https://apod.nasa.gov/apod/ap250804.html",
    description: "What are these gigantic blue arcs near the Andromeda Galaxy (M31)?\n\nDiscovered in 2022 by amateur astronomers, the faint arcs -- dubbed\nSDSO 1\n-- span nearly the same angular size as M31 itself",
    enclosures: [
      {
        url: "https://apod.nasa.gov/apod/image/2508/M31Oxy_Collab_960.jpg",
        length: 0,
        type: "image/jpg",
      }
    ],
    guid: {
      value: "https://apod.nasa.gov/apod/ap250804.html",
    },
    pubDate: "Mon, 04 Aug 2025 11:00:00 GMT",
    dc: {
      creator: "Ogle",
    },
    content: {
      encoded: "<img src=\"https://apod.nasa.gov/apod/image/2508/M31Oxy_Collab_960.jpg\" alt=\"The Andromeda Galaxy is shown just right of center,\nwhile some unusual blue arcs appear to its left.\nPlease see the explanation for more detailed information.\" style=\"max-width:100%\"><br><b> Explanation: </b>\nWhat are these gigantic blue arcs near the Andromeda Galaxy (M31)?\n\n<a href=\"https://iopscience.iop.org/article/10.3847/2515-5172/acaf7e\">Discovered in 2022</a> by amateur astronomers, the faint arcs -- dubbed\n<a href=\"https://www.astrobin.com/1d8ivk/\">SDSO 1</a>\n-- span nearly the same angular size as M31 itself.\n\nAt first, their origin was a mystery: are they actually\n<a href=\"ap230117.html\">near the Andromeda Galaxy</a>,\nor alternatively <a href=\"https://www.reddit.com/r/CatsBeingCats/comments/17psiw8/cats_basking_in_a_sun_bath/#lightbox\">near to our Sun</a>?\n\nNow, over 550 hours of combined exposure\nand a collaboration between amateur and\nprofessional astronomers has revealed strong evidence\nfor their true nature: SDSO 1 is not\n<a href=\"https://science.nasa.gov/asset/hubble/intergalactic-absorbtion-clouds/\">intergalactic</a>, but a new class of\n<a href=\"ap250713.html\">planetary nebula</a> within our galaxy.\n\nDubbed a Ghost Planetary Nebula (GPN), SDSO 1\nis the first recognized member of a new subclass of faded\n<a href=\"https://science.nasa.gov/category/universe/nebulae/planetary-nebulae/\">planetary nebulas</a>, along with seven others also\n<a href=\"https://arxiv.org/abs/2507.15834\">recently identified</a>.\n\nShown in blue are extremely faint\n<a href=\"https://www.astronomy.com/science/oxygen-the-color-of-life/\">oxygen emission</a> from the shock waves, while the\n<a href=\"ap221024.html\">surrounding red</a>\nis a hydrogen-emitting trail that indicates the GPN's age.",
    },
  }
  */

	const entry: JsonlEntry = {};

	if (item.pubDate) {
		const dateString = new Date(item.pubDate).toISOString().split('T')[0];
		if (dateString) {
			entry.date = dateString;
		}
	}

	if (item.description) {
		entry.summary = item.description;
	}

  if (item.content) {
    const itemContent = item.content;
    if (itemContent.encoded) {
      const itemContentEncoded = itemContent.encoded;

      const altStartMarkerStart = (itemContentEncoded).indexOf(altStartMarker);

      if (altStartMarkerStart !== -1) {
        const altStartMarkerEnd = altStartMarkerStart + altStartMarker.length;

        const afterAltStartMarker = itemContentEncoded.slice(altStartMarkerEnd);

        const altEndMarkerStart = afterAltStartMarker.indexOf(altEndMarker);

        if (altEndMarkerStart !== -1) {
          entry.alt = afterAltStartMarker.slice(0, altEndMarkerStart);
        }
      }

      const explanationMarkerStart = (itemContentEncoded).indexOf(explanationMarker);

      if (explanationMarkerStart !== -1) {
        const explanationMarkerEnd = explanationMarkerStart + explanationMarker.length;

        entry.description = itemContentEncoded.slice(explanationMarkerEnd);
      }
    }
  }

  const imageEnclosure = item.enclosures?.find (function isImage({type}) {return type?.startsWith('image/')});

  if (imageEnclosure) {
    entry.hdurl = imageEnclosure.url!;
    entry.url = imageEnclosure.url!;
  } else {
    throw new Error('no image found');
  }

	if (item.title) {
		entry.title = item.title;
	}

	if (Object.keys(entry).length > 0) {
		jsonlLines.push(JSON.stringify(entry));
	}
}

await writeFile(`${import.meta.dirname}/feed.jsonl`, jsonlLines.join('\n'), 'utf8');
