const STORAGE_KEY = "afford_url_shortener_v1";

export function readStore() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : { urls: {} };
}

export function writeStore(store) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function saveNewShortLink(obj) {
  const store = readStore();
  store.urls[obj.shortcode] = obj;
  writeStore(store);
}

export function getUrl(shortcode) {
  const store = readStore();
  return store.urls[shortcode];
}

export function getAllUrls() {
  const store = readStore();
  return Object.values(store.urls);
}
