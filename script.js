/**
 * VITE_NASA_API_KEY is stored in file `.env`
 * @type string
 */
const apiKey = import.meta.env?.VITE_NASA_API_KEY ?? 'DEMO_KEY';
const url = import.meta.env?.VITE_APOD_URL ?? 'http://localhost:10001';

const today = new Date();

const d = today.getDate();

// Jan is 0.
const m = today.getMonth() + 1;

const y = today.getFullYear();

const $0d = String(d).padStart(2, '0');

const $0m = String(m).padStart(2, '0');

const yyyy = String(y);

const yyyyHyphen0mHyphen0d = `${yyyy}-${$0m}-${$0d}`;

// trying to cache today
const fetched = await (await fetch(`${url}?${String(new URLSearchParams({
  api_key: apiKey,
  date: yyyyHyphen0mHyphen0d
}))}`)).json();

if (fetched.error && fetched.latestAvailableDate) {
  const latestAvailableFetched = await (await fetch(`${url}?${String(new URLSearchParams({api_key: apiKey, date: fetched.latestAvailableDate}))}`)).json();

  console.log(latestAvailableFetched);
}
