// Server-side only: the key is read from the environment (FOXAPIS_KEY) and never reaches the browser.
const API = "https://api.foxapis.com";

const day = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);

// New SEC Form D filings (private raises) from the last `days` days. One call returns up to `limit` rows.
export async function newRaises({ days = 7, limit = 10 } = {}) {
  const key = process.env.FOXAPIS_KEY;
  if (!key) throw new Error("FOXAPIS_KEY is not set. Create a key at https://foxapis.com/trial and add it as an environment variable.");
  const url = `${API}/v1/raises/form-d/list?limit=${limit}&date_from=${day(days)}`;
  // revalidate: the page is rebuilt at most once an hour, so a busy page does not spend a credit per visit
  const r = await fetch(url, { headers: { Authorization: `Bearer ${key}` }, next: { revalidate: 3600 } });
  if (!r.ok) throw new Error(`FoxAPIs answered ${r.status}. See https://foxapis.com/docs/errors-and-limits`);
  return r.json();
}

export const usd = (n) => (n == null ? "not stated" : n === 0 ? "nothing sold yet" : "$" + Number(n).toLocaleString("en-US"));
