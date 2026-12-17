const KEY = import.meta.env.VITE_OMDB_KEY;

export async function omdb(params, signal) {
  if (!KEY) throw new Error("API key is missing. Add it to the .env file.");
  const query = new URLSearchParams({ apikey: KEY, ...params });
  const res = await fetch(`https://www.omdbapi.com/?${query}`, { signal });
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error);
  return data;
}
