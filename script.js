// type JsonlEntry = {
//   date?: string;
//   summary?: string;
//   alt?: string;
//   description?: string;
//   hdurl?: string;
//   url?: string;
//   title?: string;
// };

const { apiKey, url, mode, } = {
  apiKey: import.meta.env?.VITE_NASA_API_KEY ?? 'DEMO_KEY',
  url: import.meta.env?.VITE_APOD_URL ?? 'http://localhost:10001',
  mode: import.meta.env?.MODE ?? 'production',
};

const random = mode === 'production' ? Math.random : () => 0.1;

const currentCard = document.querySelector('.current.card',);

if (!currentCard)
  throw new Error('must be a current card',);

const currentDateInput = currentCard.querySelector('.dateInput',);

if (!currentDateInput)
  throw new Error('current date input not found',);

const currentFavoriteToggle = currentCard.querySelector('.favoriteToggle',);

if (!currentFavoriteToggle)
  throw new Error('current favorite toggle not found',);

const favoritesList = document.querySelector('.favorites__list',);

if (!favoritesList)
  throw new Error('favorites list not found',);

favoritesList.innerHTML = getStored();

function updateStored() {
  localStorage.setItem('favoritesList', favoritesList.innerHTML,);
}

/**
 *
 * @returns {string} valid html
 */
function getStored() {
  return localStorage.getItem('favoritesList',) ?? '';
}

/**
 * Updates both the value property and value attribute of an input element.
 *
 * The `value` property represents the current value, while the `value` attribute
 * represents the default/initial value. Setting the property alone doesn't update
 * the attribute in the DOM, so innerHTML won't reflect the current value.
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes#content_versus_idl_attributes MDN: Content versus IDL attributes}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/value MDN: HTMLInputElement.value property}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/defaultValue MDN: HTMLInputElement.defaultValue property}
 *
 * @param {HTMLInputElement} inputElement
 * @param {string} newValue
 */
function updateValue(inputElement, newValue)
{
  inputElement.value = newValue;
  inputElement.setAttribute('value', newValue);
}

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

/**
 * @param {<const T>[]} myArray
 * @returns {T}
 */
function getRandomItem(myArray,) {
  return myArray[(random() * myArray.length) | 0];
}

/**
 * @param {HTMLElement} card
 * @param {{date?: string, summary?: string, alt?: string, description?: string, hdurl?: string, url?: string, title?: string}} data
 */
function populateCard(card, data,) {
  const img = card.querySelector('.small.image',);
  const largeImg = card.querySelector('.large.image',);
  const imageTitle = card.querySelector('.imageTitle',);
  const summarySpan = card.querySelector('.details__summary',);
  const detailsContent = card.querySelector('.details__content',);

  img.src = data.url;
  img.alt = data.alt || data.title;
  img.title = data.alt || data.title;
  largeImg.src = data.hdurl;
  largeImg.alt = data.alt || data.title;
  largeImg.title = data.alt || data.title;

  imageTitle.textContent = data.title;

  const paragraphs = data.description.split('\n\n',).filter(p => p.trim());
  summarySpan.textContent = data.summary || paragraphs.at(0,);

  detailsContent.innerHTML = paragraphs.map(p => `<p>${p}</p>`).join('\n',);
}

const { fetched: {
  /**
   * @type {(`${number}-${number}-${number}`)[]}
   */ availableDates,
}, } = await getResponse(
  getFormattedDate(new Date(0,),),
);

await (async function firstFetch() {
  const chosenDate = getRandomItem(
    availableDates.filter(function notFavorited(myDate,) {
      return !(getStored()?.includes(myDate,));
    },),
  );
  updateValue(currentDateInput, chosenDate);

  const { fetched, ok, } = await getResponse(chosenDate,);
  if (!ok)
    throw new Error('response',);
  populateCard(currentCard, fetched,);
})();

document.querySelectorAll('.image.small',).forEach(
  function onEachSmallImage(eachSmallImage,) {
    eachSmallImage.addEventListener('click', function onSmallImage(event,) {
      /** @type HTMLDialogElement */
      const dialog = event.target.parentElement.querySelector('dialog',);
      dialog.showModal();
    },);
  },
);
document.querySelectorAll('.favoriteToggle',).forEach(
  function onEachFavoriteToggle(eachFavoriteToggle,) {
    eachFavoriteToggle.addEventListener('click', async function onFavoriteToggle(event,) {
      /** @type HTMLElement */
      const card = event.target.closest('.card',);
      if (!card)
        throw new Error('favorite toggle not in card',);
      const dateInput = card.querySelector('.dateInput',);
      if (!dateInput)
        throw new Error('no dateInput associated',);

      if (card.classList.contains('current',)) {
        card.classList.remove('current',);
        /** @type HTMLElement */
        const cloned = card.cloneNode(true,);
        const toBeFavoritedText = cloned.querySelector('.favoriteToggle__text',);
        if (!toBeFavoritedText)
          throw new Error('no heart',);
        toBeFavoritedText.textContent = '♥';

        // cloned element doesn't have event listeners cloned automatically.
        const favoriteToggleCloned = cloned.querySelector('.favoriteToggle');
        if (!favoriteToggleCloned) {
          throw new Error("no toggle");
        }
        favoriteToggleCloned.addEventListener('click', onFavoriteToggle);

        favoritesList.insertBefore(cloned, favoritesList
          .querySelector(':scope:last-child',) ?? null,);

        updateStored();

        const newChosenDate = getRandomItem(
          availableDates.filter(function notFavorited(myDate,) {
            return !(getStored()?.includes(myDate,));
          },),
        );

        updateValue(dateInput, newChosenDate);

        const { fetched, ok, } = await getResponse(newChosenDate,);
        if (!ok)
          throw new Error('response',);
        populateCard(card, fetched,);
        card.classList.add('current',);
      }
      else {
        // Hypothesis: cloned element doesn't have event listeners migrated?
        console.log(card);
        // Why doesn't this actually remove the favorited card?
        card.remove();

        updateStored();
      }
    },);
  },
);
