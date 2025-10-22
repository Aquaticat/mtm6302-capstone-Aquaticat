// type JsonlEntry = {
//   date?: string;
//   summary?: string;
//   alt?: string;
//   description?: string;
//   hdurl?: string;
//   url?: string;
//   title?: string;
// };

const { apiKey, url, } = {
  apiKey: import.meta.env?.VITE_NASA_API_KEY ?? 'DEMO_KEY',
  url: import.meta.env?.VITE_APOD_URL ?? 'http://localhost:10001',
};

const currentCard = document.querySelector('.current.card');

if (!currentCard) {
  throw new Error('must be a current card');
}

const currentDateInput = currentCard.querySelector('.dateInput',);

if (!currentDateInput)
  throw new Error('current date input not found',);

const currentFavoriteToggle = currentCard.querySelector('.favoriteToggle',);

if (!currentFavoriteToggle)
  throw new Error('current favorite toggle not found',);

const favoritesList = document.querySelector('.favorites__list',);

if (!favoritesList)
  throw new Error('favorites list not found',);

/**
 * @param {Date} myDate
 * @returns `${number}-${number}-${number}`
 */
function getFormattedDate(myDate,) {
  const { d, m, y, } = {
    d: myDate.getDate(),
    m: myDate.getMonth() + 1,
    y: myDate.getFullYear(),
  };

  const { $0d, $0m, yyyy, } = { $0d: String(d,).padStart(2, '0',),
    $0m: String(m,).padStart(2, '0',), yyyy: String(y,), };

  const yyyyHyphen0mHyphen0d = `${yyyy}-${$0m}-${$0d}`;

  return yyyyHyphen0mHyphen0d;
}

/**
 * @param {`${number}-${number}-${number}`} myFormattedDate
 * @returns {fetched: {date?: string, summary?: string, alt?: string, description?: string, hdurl?: string, url?: string, title?:string}, ok: boolean}
 */
async function getResponse(myFormattedDate,) {
  const response = await fetch(`${url}?${
    String(new URLSearchParams({
      api_key: apiKey,
      date: myFormattedDate,
    },),)
  }`,);
  return { fetched: await response.json(), ok: response.ok, };
}

// avoid already favorited dates.

const { fetched: {
  /**
   * @type `${number}-${number}-${number}`[]
   */ availableDates,
}, } = await getResponse(
  getFormattedDate(new Date(0,),),
);

await (async function firstFetch() {
  const chosenDate = availableDates[(Math.random() * availableDates.length) | 0];
  currentDateInput.value = chosenDate;
  // TODO: Actually fetch and populate.
})();

document.querySelectorAll('.favoriteToggle',).forEach(
  function onEachFavoriteToggle(eachFavoriteToggle,) {
    eachFavoriteToggle.addEventListener('click', async function onFavoriteToggle(event,) {
      /** @type HTMLElement */
      const card = event.target.closest('.card',);
      if (!card)
        throw new Error('favorite toggle not in card',);
      const dateInput = card.querySelector('.dateInput',);
      if (!dateInput) {
        throw new Error('no dateInput associated');
      }

      if (card.classList.contains('current',)) {
        card.classList.remove('current',);
        const cloned = card.cloneNode(true,);

        favoritesList.insertBefore(cloned, favoritesList
          .querySelector(':scope:last-child',) ?? null,);

        // TODO: pick a new date to display
        const newChosenDate = availableDates[(Math.random() * availableDates.length) | 0];

        dateInput.value = newChosenDate;
        // TODO: Actually fetch and populate
        const {fetched} = await getResponse(newChosenDate);
        card.classList.add('current')
      }
    },);
  },
);
