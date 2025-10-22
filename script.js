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

const currentDateInput = document.querySelector('.current.card .dateInput',);

if (!currentDateInput)
  throw new Error('current date input not found',);

/**
 * @param {Date} myDate
 * @returns string
 */
function getFormattedDate(myDate,) {
  const { d, m, y, } = {
    d: today.getDate(),
    m: today.getMonth() + 1,
    y: today.getFullYear(),
  };

  const { $0d, $0m, yyyy, } = { $0d: String(d,).padStart(2, '0',),
    $0m: String(m,).padStart(2, '0',), yyyy: String(y,), };

  const yyyyHyphen0mHyphen0d = `${yyyy}-${$0m}-${$0d}`;

  return yyyyHyphen0mHyphen0d;
}

/**
 * @param {Date} myDate
 * @returns {fetched: {date?: string, summary?: string, alt?: string, description?: string, hdurl?: string, url?: string, title?:string}, ok: boolean}
 */
async function getResponse(myDate,) {
  const response = await fetch(`${url}?${
    String(new URLSearchParams({
      api_key: apiKey,
      date: myDate,
    },),)
  }`,);
  return { fetched: await response.json(), ok: response.ok, };
}

await (async function firstFetch() {
  const todayFormatted = getFormattedDate(new Date(),);

  const { fetched, ok, } = await getResponse(todayFormatted);

  if (ok) {
    currentDateInput.value = todayFormatted;
  }
  else {
    if (fetched.latestAvailableDate) {
      currentDateInput.value = fetched.latestAvailableDate;

      const {fetched: latestAvailableFetched, ok: latestAvailableOk} = await getResponse(fetched.latestAvailableDate);

      if (!latestAvailableOk) {
        throw new Error('not ok');
      }

      console.log(latestAvailableFetched,);
    }
    else {
      throw new Error(`unexpected error response ${response}`,);
    }
  }
  // TODO: Also cache non-error fetch in localStorage
  //  JsonlEntry can be cached as a string, but hdurl/url, both of which leads to a image url, must be fetched and cached.
})();
