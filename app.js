/* =========================================================
   Быстрый билет — app.js
   Plain JavaScript, no libraries.
   Sections:
     1. Data (cities, classes, constants)
     2. State + helpers
     3. Search form (cities, dates, counters, validation)
     4. Mock flights generator (duration, price)
     5. Rendering flights (every card has its own buttons)
     6. Price charts (SVG): week / month / year / days before
     7. Cart (demo: payment is disabled)
     8. Registration / login / profile
     9. Popular destinations
    10. Currency + start of the app
   ========================================================= */

/* ---------- 1. DATA ---------- */

// Cities: lat/lon are used to count the distance, tz is the UTC offset in hours
// (winter time, the same for all dates - this is a mock). To add a city, add one line here.
const CITIES = [
  { name: "Алматы",          code: "ALA", lat: 43.24, lon: 76.89,  tz: 5 },
  { name: "Астана",          code: "NQZ", lat: 51.13, lon: 71.43,  tz: 5 },
  { name: "Москва",          code: "MOW", lat: 55.75, lon: 37.62,  tz: 3 },
  { name: "Санкт-Петербург", code: "LED", lat: 59.93, lon: 30.36,  tz: 3 },
  { name: "Сочи",            code: "AER", lat: 43.6,  lon: 39.72,  tz: 3 },
  { name: "Казань",          code: "KZN", lat: 55.8,  lon: 49.1,   tz: 3 },
  { name: "Екатеринбург",    code: "SVX", lat: 56.84, lon: 60.6,   tz: 5 },
  { name: "Новосибирск",     code: "OVB", lat: 55.01, lon: 82.93,  tz: 7 },
  { name: "Калининград",     code: "KGD", lat: 54.71, lon: 20.51,  tz: 2 },
  { name: "Владивосток",     code: "VVO", lat: 43.12, lon: 131.89, tz: 10 },
  { name: "Минск",           code: "MSQ", lat: 53.9,  lon: 27.57,  tz: 3 },
  { name: "Тбилиси",         code: "TBS", lat: 41.72, lon: 44.79,  tz: 4 },
  { name: "Баку",            code: "GYD", lat: 40.41, lon: 49.87,  tz: 4 },
  { name: "Стамбул",         code: "IST", lat: 41.0,  lon: 28.97,  tz: 3 },
  { name: "Дубай",           code: "DXB", lat: 25.25, lon: 55.36,  tz: 4 },

  // ---- added: Kazakhstan, Central Asia, Russia, Europe, Asia, Middle East, USA ----
  { name: "Шымкент", code: "CIT", lat: 42.36, lon: 69.48, tz: 5 },
  { name: "Актау", code: "SCO", lat: 43.86, lon: 51.09, tz: 5 },
  { name: "Атырау", code: "GUW", lat: 47.12, lon: 51.82, tz: 5 },
  { name: "Караганда", code: "KGF", lat: 49.67, lon: 73.33, tz: 5 },
  { name: "Ташкент", code: "TAS", lat: 41.26, lon: 69.28, tz: 5 },
  { name: "Самарканд", code: "SKD", lat: 39.7, lon: 66.98, tz: 5 },
  { name: "Бишкек", code: "FRU", lat: 43.06, lon: 74.48, tz: 6 },
  { name: "Душанбе", code: "DYU", lat: 38.54, lon: 68.82, tz: 5 },
  { name: "Ереван", code: "EVN", lat: 40.15, lon: 44.4, tz: 4 },
  { name: "Нижний Новгород", code: "GOJ", lat: 56.23, lon: 43.78, tz: 3 },
  { name: "Самара", code: "KUF", lat: 53.5, lon: 50.16, tz: 4 },
  { name: "Уфа", code: "UFA", lat: 54.56, lon: 55.88, tz: 5 },
  { name: "Челябинск", code: "CEK", lat: 55.31, lon: 61.5, tz: 5 },
  { name: "Омск", code: "OMS", lat: 54.97, lon: 73.31, tz: 6 },
  { name: "Красноярск", code: "KJA", lat: 56.17, lon: 92.49, tz: 7 },
  { name: "Иркутск", code: "IKT", lat: 52.27, lon: 104.39, tz: 8 },
  { name: "Хабаровск", code: "KHV", lat: 48.52, lon: 135.19, tz: 10 },
  { name: "Ростов-на-Дону", code: "ROV", lat: 47.49, lon: 39.92, tz: 3 },
  { name: "Краснодар", code: "KRR", lat: 45.03, lon: 39.17, tz: 3 },
  { name: "Париж", code: "CDG", lat: 49.01, lon: 2.55, tz: 1 },
  { name: "Лондон", code: "LHR", lat: 51.47, lon: -0.45, tz: 0 },
  { name: "Берлин", code: "BER", lat: 52.37, lon: 13.5, tz: 1 },
  { name: "Рим", code: "FCO", lat: 41.8, lon: 12.25, tz: 1 },
  { name: "Мадрид", code: "MAD", lat: 40.47, lon: -3.56, tz: 1 },
  { name: "Барселона", code: "BCN", lat: 41.3, lon: 2.08, tz: 1 },
  { name: "Амстердам", code: "AMS", lat: 52.31, lon: 4.76, tz: 1 },
  { name: "Прага", code: "PRG", lat: 50.1, lon: 14.26, tz: 1 },
  { name: "Вена", code: "VIE", lat: 48.11, lon: 16.57, tz: 1 },
  { name: "Афины", code: "ATH", lat: 37.94, lon: 23.94, tz: 2 },
  { name: "Варшава", code: "WAW", lat: 52.17, lon: 20.97, tz: 1 },
  { name: "Будапешт", code: "BUD", lat: 47.44, lon: 19.26, tz: 1 },
  { name: "Белград", code: "BEG", lat: 44.82, lon: 20.31, tz: 1 },
  { name: "Пекин", code: "PEK", lat: 40.08, lon: 116.58, tz: 8 },
  { name: "Шанхай", code: "PVG", lat: 31.14, lon: 121.81, tz: 8 },
  { name: "Гонконг", code: "HKG", lat: 22.31, lon: 113.91, tz: 8 },
  { name: "Сеул", code: "ICN", lat: 37.46, lon: 126.44, tz: 9 },
  { name: "Токио", code: "HND", lat: 35.55, lon: 139.78, tz: 9 },
  { name: "Бангкок", code: "BKK", lat: 13.69, lon: 100.75, tz: 7 },
  { name: "Пхукет", code: "HKT", lat: 8.11, lon: 98.32, tz: 7 },
  { name: "Сингапур", code: "SIN", lat: 1.36, lon: 103.99, tz: 8 },
  { name: "Куала-Лумпур", code: "KUL", lat: 2.75, lon: 101.71, tz: 8 },
  { name: "Хошимин", code: "SGN", lat: 10.82, lon: 106.66, tz: 7 },
  { name: "Бали", code: "DPS", lat: -8.75, lon: 115.17, tz: 8 },
  { name: "Дели", code: "DEL", lat: 28.56, lon: 77.1, tz: 5.5 },
  { name: "Мале (Мальдивы)", code: "MLE", lat: 4.19, lon: 73.53, tz: 5 },
  { name: "Доха", code: "DOH", lat: 25.27, lon: 51.61, tz: 3 },
  { name: "Абу-Даби", code: "AUH", lat: 24.43, lon: 54.65, tz: 4 },
  { name: "Тель-Авив", code: "TLV", lat: 32.01, lon: 34.88, tz: 2 },
  { name: "Каир", code: "CAI", lat: 30.12, lon: 31.41, tz: 2 },
  { name: "Хургада", code: "HRG", lat: 27.18, lon: 33.8, tz: 2 },
  { name: "Шарм-эш-Шейх", code: "SSH", lat: 27.98, lon: 34.39, tz: 2 },
  { name: "Анталья", code: "AYT", lat: 36.9, lon: 30.8, tz: 3 },
  { name: "Нью-Йорк", code: "JFK", lat: 40.64, lon: -73.78, tz: -5 },
  { name: "Лос-Анджелес", code: "LAX", lat: 33.94, lon: -118.41, tz: -8 },
  { name: "Майами", code: "MIA", lat: 25.79, lon: -80.29, tz: -5 },
];

// Cabin classes. multiplier = price compared with economy,
// bags = how many bags per passenger are already included in the ticket
const CABINS = {
  economy: {
    name: "Эконом",
    tagline: "Всё необходимое для спокойного перелёта",
    multiplier: 1,
    bags: 0,
    services: [
      { text: "Ручная кладь до 10 кг" },
      { text: "Стандартное кресло, шаг между рядами ~76 см" },
      { text: "Напитки на борту" },
      { text: "Багаж 23 кг — за доплату", paid: true },
      { text: "Горячее питание — за доплату", paid: true },
      { text: "Выбор места при регистрации — за доплату", paid: true },
    ],
  },
  business: {
    name: "Бизнес",
    tagline: "Больше места, комфорта и услуг",
    multiplier: 2.6,
    bags: 1,
    services: [
      { text: "Ручная кладь до 15 кг + личный предмет" },
      { text: "1 место багажа до 32 кг включено" },
      { text: "Широкое кресло с большим наклоном спинки" },
      { text: "Горячее питание и напитки" },
      { text: "Приоритетная регистрация и посадка" },
      { text: "Бесплатный выбор места" },
      { text: "Бизнес-зал в аэропорту" },
    ],
  },
  first: {
    name: "1 класс",
    tagline: "Максимум комфорта от двери до двери",
    multiplier: 4.5,
    bags: 2,
    services: [
      { text: "Ручная кладь до 15 кг + личный предмет" },
      { text: "2 места багажа до 32 кг включено" },
      { text: "Кресло-кровать, полностью раскладывается" },
      { text: "Меню от шеф-повара и напитки без ограничений" },
      { text: "Приоритетный проход (Fast Track) и посадка" },
      { text: "Персональный бортпроводник" },
      { text: "Бизнес-зал и трансфер до аэропорта" },
    ],
  },
};

const AIRLINES = ["AeroNord", "SkyWay", "Zeleny Air", "Altai Jet", "Silk Wings", "Baltic Lines"];

// Popular countries. photo = search words: a real photo is found on Wikimedia Commons in the browser.
// img = local picture from /images: it is shown first and stays if the photo cannot be loaded.
const DESTINATIONS = [
  { country: "Турция",   code: "IST", photo: "Hagia Sophia Istanbul", img: "images/istanbul.svg", note: "Босфор и мечети" },
  { country: "ОАЭ",      code: "DXB", photo: "Dubai skyline Burj Khalifa", img: "images/dubai.svg",    note: "небоскрёбы и пляжи" },
  { country: "Франция",  code: "CDG", photo: "Eiffel Tower Paris", img: "images/paris.svg",    note: "город любви" },
  { country: "Таиланд",  code: "BKK", photo: "Wat Arun Bangkok", img: "images/bangkok.svg",  note: "храмы и еда" },
  { country: "Япония",   code: "HND", photo: "Mount Fuji Japan", img: "images/tokyo.svg",    note: "Фудзи и сакура" },
  { country: "Италия",   code: "FCO", photo: "Colosseum Rome", img: "images/rome.svg",     note: "Колизей и паста" },
  { country: "Мальдивы", code: "MLE", photo: "Maldives island beach", img: "images/maldives.svg", note: "острова и океан" },
  { country: "Египет",   code: "CAI", photo: "Giza pyramids Egypt", img: "images/cairo.svg",    note: "пирамиды" },
];

const BAG_PRICE = 3500;     // price of one extra bag, rubles

// Currencies. All prices inside the code are counted in rubles,
// and are converted only when shown on the screen.
// perRuble = how many units of this currency you get for 1 ruble.
// The rates are approximate (mock) - change them here if you need.
const CURRENCIES = {
  RUB: { symbol: "₽", perRuble: 1 },
  KZT: { symbol: "₸", perRuble: 6.25 },     // about 500 tenge = 1 dollar
  USD: { symbol: "$", perRuble: 0.0125 },   // about 80 rubles = 1 dollar
};
const MAX_PASSENGERS = 9;
const MAX_BAGS = 3;         // per passenger
const SPEED_KMH = 800;      // average speed of the plane

// Seasonal price factor for each month (January = index 0)
const SEASON = [0.9, 0.85, 0.9, 0.95, 1.0, 1.1, 1.3, 1.35, 1.1, 0.95, 0.85, 1.25];
const MONTH_FULL = ["январь", "февраль", "март", "апрель", "май", "июнь", "июль", "август", "сентябрь", "октябрь", "ноябрь", "декабрь"];
const MONTH_NAMES = ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];

// How price depends on days left before departure: [days, factor]
const DAYS_BEFORE = [
  [1, 1.7], [3, 1.5], [7, 1.3], [14, 1.15], [21, 1.05],
  [30, 0.97], [45, 0.88], [60, 0.9], [90, 0.97], [120, 1.05],
];

/* ---------- 2. STATE + HELPERS ---------- */

// One object holds everything the app needs to remember
const state = {
  passengers: 1,
  bags: 0,
  chartView: { period: "week", split: false },   // which chart is shown
  chartData: {},  // data of the charts (for clicks)
  search: null,   // last valid search: { origin, destination, date, returnDate, ... }
  flights: [],    // flights found for the last search
  currency: loadJson("currency", "RUB"),
  cart: loadJson("cart", []),
  user: loadJson("session", null),
};

// Short helpers for getting elements
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

// localStorage can be blocked by the browser, so we wrap it in try/catch
function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Не удалось сохранить данные в браузере", true);
  }
}

// Rubles -> number in the chosen currency
function convert(rubles) {
  return rubles * CURRENCIES[state.currency].perRuble;
}

// 12500 -> "12 500 ₽" (or "₸" / "$", depending on the chosen currency)
function formatPrice(rubles) {
  const { symbol } = CURRENCIES[state.currency];
  const text = Math.round(convert(rubles)).toLocaleString("ru-RU");
  return state.currency === "USD" ? `${symbol}${text}` : `${text} ${symbol}`;
}

// 125 -> "2 ч 05 мин"
function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h} ч ${String(m).padStart(2, "0")} мин`;
}

// Date -> "2026-12-31" (the format of <input type="date">)
function toInputDate(date) {
  const p = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;   // local date, not UTC
}

// Date -> "31.12.2026"
function formatDate(isoDate) {
  const [y, m, d] = isoDate.split("-");
  return `${d}.${m}.${y}`;
}

// Minutes since midnight -> "08:05"
function formatClock(totalMinutes) {
  const m = ((totalMinutes % 1440) + 1440) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

// Small message at the bottom of the screen
let toastTimer;
function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3200);
}

// Shows or clears the red error text under a field
function setError(input, message) {
  const error = $(`#${input.id}-error`);
  error.textContent = message;
  error.hidden = !message;
  input.setAttribute("aria-invalid", String(Boolean(message)));
}

// <dialog> opens with showModal(); very old browsers do not have it, so we have a fallback
function openDialog(dialog) {
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function closeDialog(dialog) {
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
}

// Prevents "<" and ">" from breaking our HTML when we insert user text
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- 3. SEARCH FORM ---------- */

const originInput = $("#origin");
const destinationInput = $("#destination");
const departureInput = $("#departure");
const returnInput = $("#return");

// "Москва (MOW)" is shown in the list of suggestions
function cityLabel(city) {
  return `${city.name} (${city.code})`;
}

// ---- City picker (own dropdown list, works in every browser and on phones) ----
// Every city field is: <div class="combo"> <input> <button> <ul class="combo-list"> </div>
function setupCityPicker(input) {
  const box = input.closest(".combo");
  const list = box.querySelector(".combo-list");
  const toggle = box.querySelector(".combo-toggle");
  let active = -1;                                  // index of the highlighted row

  const rows = () => Array.from(list.querySelectorAll("li[data-code]"));

  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    active = -1;
  }

  // Show cities that contain the typed text (name or code). Empty text = all cities.
  function open(showAll = false) {
    const query = input.value.trim().toLowerCase();
    const matches = CITIES.filter((c) =>
      showAll || !query || c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query));

    list.innerHTML = matches.length
      ? matches.map((c) => `<li role="option" data-code="${c.code}"><span>${c.name}</span><small>${c.code}</small></li>`).join("")
      : `<li class="combo-empty">Такого города нет в списке</li>`;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    active = -1;
  }

  function choose(code) {
    const city = CITIES.find((c) => c.code === code);
    input.value = cityLabel(city);
    setError(input, "");
    close();
    input.dispatchEvent(new Event("change"));
  }

  function highlight(index) {
    const items = rows();
    if (items.length === 0) return;
    active = (index + items.length) % items.length;
    items.forEach((li, i) => li.classList.toggle("is-active", i === active));
    items[active].scrollIntoView({ block: "nearest" });
  }

  input.addEventListener("focus", () => open(true));
  input.addEventListener("click", () => { if (list.hidden) open(true); });
  input.addEventListener("input", () => open(false));

  // mousedown (not click) so the input does not lose focus before we read the choice
  list.addEventListener("mousedown", (event) => {
    event.preventDefault();
    const row = event.target.closest("li[data-code]");
    if (row) choose(row.dataset.code);
  });

  toggle.addEventListener("click", () => {
    if (list.hidden) { input.focus(); open(true); } else { close(); }
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") { event.preventDefault(); if (list.hidden) open(true); highlight(active + 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); highlight(active - 1); }
    else if (event.key === "Enter" && !list.hidden && active >= 0) { event.preventDefault(); choose(rows()[active].dataset.code); }
    else if (event.key === "Escape" || event.key === "Tab") { close(); }
  });

  // Click anywhere else closes the list
  document.addEventListener("mousedown", (event) => { if (!box.contains(event.target)) close(); });
}

function setupCityPickers() {
  setupCityPicker(originInput);
  setupCityPicker(destinationInput);
}

// Find a city by name, by code, or by the full label. Returns undefined if not found.
function findCity(text) {
  const query = text.trim().toLowerCase();
  if (!query) return undefined;
  return CITIES.find((c) =>
    c.name.toLowerCase() === query ||
    c.code.toLowerCase() === query ||
    cityLabel(c).toLowerCase() === query
  );
}

// Three class buttons (economy / business / first) inside the search form
function fillCabinButtons() {
  $("#cabin-group").innerHTML = Object.entries(CABINS).map(([id, cabin], index) => `
    <label>
      <input type="radio" name="cabin" value="${id}" ${index === 0 ? "checked" : ""}>
      <span>${cabin.name}</span>
    </label>`).join("");
}

function getSelectedValue(name) {
  return $(`input[name="${name}"]:checked`).value;
}

// "+" and "-" buttons for passengers and bags
function setupCounters() {
  const limits = { passengers: [1, MAX_PASSENGERS], bags: [0, MAX_BAGS] };

  $$(".counter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.counter;            // "passengers" or "bags"
      const [min, max] = limits[key];
      const next = state[key] + Number(button.dataset.delta);

      if (next < min || next > max) {
        showToast(key === "passengers"
          ? `Пассажиров может быть от ${min} до ${max}`
          : `Багажа может быть от ${min} до ${max} мест на человека`, true);
        return;
      }
      state[key] = next;
      $(`#${key}-value`).textContent = next;
    });
  });
}

// Dates: no past days, return date is not earlier than departure
function setupDates() {
  const today = toInputDate(new Date());
  departureInput.min = today;
  returnInput.min = today;

  departureInput.addEventListener("change", () => {
    returnInput.min = departureInput.value || today;
    if (returnInput.value && returnInput.value < returnInput.min) returnInput.value = "";
  });

  // The return field works only for round trips
  $$('input[name="tripType"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isRound = getSelectedValue("tripType") === "round";
      returnInput.disabled = !isRound;
      if (!isRound) { returnInput.value = ""; setError(returnInput, ""); }
    });
  });
}

// Button "swap cities"
function setupSwap() {
  $("#swap-route").addEventListener("click", () => {
    [originInput.value, destinationInput.value] = [destinationInput.value, originInput.value];
    setError(originInput, "");
    setError(destinationInput, "");
  });
}

// Checks every field and returns a search object or null
function validateSearch() {
  let ok = true;
  const origin = findCity(originInput.value);
  const destination = findCity(destinationInput.value);
  const isRound = getSelectedValue("tripType") === "round";
  const today = toInputDate(new Date());

  setError(originInput, origin ? "" : (originInput.value.trim() ? "Выберите город из списка подсказок." : "Укажите город отправления."));
  setError(destinationInput, destination ? "" : (destinationInput.value.trim() ? "Выберите город из списка подсказок." : "Укажите город назначения."));
  if (!origin || !destination) ok = false;

  if (origin && destination && origin.code === destination.code) {
    setError(destinationInput, "Города отправления и назначения не должны совпадать.");
    ok = false;
  }

  if (!departureInput.value) {
    setError(departureInput, "Выберите дату вылета.");
    ok = false;
  } else if (departureInput.value < today) {
    setError(departureInput, "Нельзя выбрать прошедшую дату.");
    ok = false;
  } else {
    setError(departureInput, "");
  }

  if (isRound) {
    if (!returnInput.value) {
      setError(returnInput, "Выберите дату возвращения.");
      ok = false;
    } else if (returnInput.value < departureInput.value) {
      setError(returnInput, "Возврат не может быть раньше вылета.");
      ok = false;
    } else {
      setError(returnInput, "");
    }
  } else {
    setError(returnInput, "");
  }

  if (!ok) {
    const firstBad = $$(".search-form input[aria-invalid='true']")[0];
    if (firstBad) firstBad.focus();
    return null;
  }

  return {
    origin,
    destination,
    date: departureInput.value,
    returnDate: isRound ? returnInput.value : null,
    passengers: state.passengers,
    bags: state.bags,
    cabin: getSelectedValue("cabin"),
  };
}

function setupSearchForm() {
  $("#search-form").addEventListener("submit", (event) => {
    event.preventDefault();               // do not reload the page
    const search = validateSearch();
    if (!search) return;

    const button = $("#search-button");
    button.disabled = true;               // protection from double click
    button.textContent = "Ищем рейсы…";

    // Small pause imitates a real server request
    setTimeout(() => {
      state.search = search;
      state.flights = generateFlights(search);
      renderResults();
      renderCharts();
      button.disabled = false;
      button.textContent = "Найти билеты →";
      $("#results-section").scrollIntoView({ behavior: "smooth" });
    }, 700);
  });

  // "Change search" returns to the form with all data kept
  $("#change-search").addEventListener("click", () => {
    $("#search-section").scrollIntoView({ behavior: "smooth" });
    originInput.focus();
  });

  $$('input[name="sort"]').forEach((radio) => radio.addEventListener("change", renderFlights));
}

/* ---------- 4. MOCK FLIGHTS ---------- */

// Distance between two cities in km (haversine formula)
function distanceKm(a, b) {
  const rad = (deg) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLon = rad(b.lon - a.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

// Flight time = distance / speed + 30 min for take-off and landing + 2.5 h per stop
function flightMinutes(origin, destination, stops) {
  const base = (distanceKm(origin, destination) / SPEED_KMH) * 60 + 30 + stops * 150;
  return Math.round(base / 5) * 5;
}

// Price of one economy ticket on an "average" day
function basePrice(origin, destination) {
  return Math.round((2200 + distanceKm(origin, destination) * 4.5) / 100) * 100;
}

// Price factor from the number of days before departure
function daysFactor(days) {
  for (const [limit, factor] of DAYS_BEFORE) {
    if (days <= limit) return factor;
  }
  return 1.05;
}

function daysUntil(isoDate) {
  const today = new Date(toInputDate(new Date()));
  return Math.max(0, Math.round((new Date(isoDate) - today) / 86400000));
}

// Random numbers that are always the same for the same text (so results do not "jump")
function seededRandom(text) {
  let seed = 0;
  for (const char of text) seed = (seed * 31 + char.charCodeAt(0)) >>> 0;
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Price of the tickets + baggage for chosen cabin
function calcPrice(flight, cabinId, passengers, bags) {
  const cabin = CABINS[cabinId];
  const trips = state.search.returnDate ? 2 : 1;                 // round trip = two flights
  const perPerson = flight.economyPrice * cabin.multiplier;
  const paidBags = Math.max(0, bags - cabin.bags);               // bags above the included ones
  const tickets = perPerson * passengers * trips;
  const baggage = paidBags * BAG_PRICE * passengers * trips;
  return { tickets, baggage, total: tickets + baggage, perPerson, paidBags };
}

function generateFlights(search) {
  const random = seededRandom(`${search.origin.code}-${search.destination.code}-${search.date}`);
  const month = new Date(search.date).getMonth();
  const factor = SEASON[month] * daysFactor(daysUntil(search.date));
  const base = basePrice(search.origin, search.destination);
  const flights = [];

  for (let i = 0; i < 6; i++) {
    const stops = random() < 0.35 ? 1 : 0;
    const duration = flightMinutes(search.origin, search.destination, stops);
    const departureMinutes = Math.floor(random() * 18 + 5) * 60 + Math.floor(random() * 4) * 15;
    // Arrival is shown in local time of the destination city
    const arrivalMinutes = departureMinutes + duration + (search.destination.tz - search.origin.tz) * 60;

    flights.push({
      id: `${search.origin.code}${search.destination.code}${search.date}-${i}`,
      airline: AIRLINES[Math.floor(random() * AIRLINES.length)],
      number: `${["SW", "AN", "ZA", "AJ"][i % 4]} ${100 + Math.floor(random() * 900)}`,
      departureMinutes,
      arrivalMinutes,
      duration,
      stops,
      economyPrice: Math.round((base * factor * (0.85 + random() * 0.4)) / 10) * 10,
      cabin: search.cabin,   // each flight card has its OWN class, passengers and bags
      passengers: search.passengers,
      bags: search.bags,
    });
  }
  return flights;
}

/* ---------- 5. RENDERING FLIGHTS ---------- */
// Every flight card keeps ITS OWN class, passengers and bags (stored in the flight object),
// so buttons of one card never change another card.

function servicesHtml(cabinId) {
  return CABINS[cabinId].services
    .map((s) => `<li class="${s.paid ? "is-paid" : ""}">${s.text}</li>`)
    .join("");
}

function renderClassCards() {
  $("#classes-grid").innerHTML = Object.entries(CABINS).map(([id, cabin]) => `
    <article class="class-card ${id === "business" ? "is-featured" : ""}">
      <h3>${cabin.name}</h3>
      <p class="class-tagline">${cabin.tagline}</p>
      <p class="class-price">${cabin.multiplier === 1 ? "Базовая цена" : `Цена ×${String(cabin.multiplier).replace(".", ",")} от эконома`}</p>
      <ul class="service-list">${servicesHtml(id)}</ul>
    </article>`).join("");
}

function renderResults() {
  const s = state.search;
  $("#results-section").hidden = false;
  $("#charts-section").hidden = false;
  $("#results-summary").textContent =
    `${s.origin.name} → ${s.destination.name}, ${formatDate(s.date)}` +
    (s.returnDate ? `, обратно ${formatDate(s.returnDate)}` : "") +
    ` · класс, пассажиров и багаж можно менять в каждой карточке отдельно`;
  renderFlights();
}

function flightTotal(flight) {
  return calcPrice(flight, flight.cabin, flight.passengers, flight.bags);
}

function sortedFlights() {
  const sortBy = getSelectedValue("sort");
  const list = [...state.flights];
  if (sortBy === "duration") list.sort((a, b) => a.duration - b.duration);
  else if (sortBy === "departure") list.sort((a, b) => a.departureMinutes - b.departureMinutes);
  else list.sort((a, b) => flightTotal(a).total - flightTotal(b).total);
  return list;
}

function flightCardHtml(flight, cheapestId) {
  const s = state.search;
  const stopsText = flight.stops === 0 ? "Без пересадок" : "1 пересадка";
  const cabinButtons = Object.entries(CABINS).map(([id, cabin]) => `
    <label>
      <input type="radio" name="cabin-${flight.id}" value="${id}" data-flight="${flight.id}" ${flight.cabin === id ? "checked" : ""}>
      <span>${cabin.name}</span>
    </label>`).join("");

  return `
    <article class="flight-card ${flight.id === cheapestId ? "is-cheapest" : ""}" data-id="${flight.id}">
      <div class="flight-main">
        <div class="airline">${flight.airline}<small>Рейс ${flight.number}</small>
          ${flight.id === cheapestId ? '<span class="badge-cheapest">Самый выгодный</span>' : ""}
        </div>
        <div class="timeline">
          <div>
            <div class="time">${formatClock(flight.departureMinutes)}</div>
            <div class="airport">${s.origin.name} · ${s.origin.code}</div>
          </div>
          <div class="duration">
            <strong>В пути: ${formatDuration(flight.duration)}</strong>
            <div class="duration-line"></div>
            ${stopsText}
          </div>
          <div>
            <div class="time">${formatClock(flight.arrivalMinutes)}</div>
            <div class="airport">${s.destination.name} · ${s.destination.code}</div>
          </div>
        </div>
        <div class="flight-price"><strong></strong><small></small></div>
      </div>

      <div class="flight-extra">
        <div class="segmented" role="radiogroup" aria-label="Класс для этого рейса">${cabinButtons}</div>
        <div class="mini-counters">
          <div class="mini-counter" title="Пассажиры">
            <span>Пасс.</span>
            <button type="button" class="counter-btn" data-fc="passengers" data-delta="-1" aria-label="Меньше пассажиров в этом рейсе">−</button>
            <output class="fc-passengers"></output>
            <button type="button" class="counter-btn" data-fc="passengers" data-delta="1" aria-label="Больше пассажиров в этом рейсе">+</button>
          </div>
          <div class="mini-counter" title="Багаж на каждого">
            <span>Багаж</span>
            <button type="button" class="counter-btn" data-fc="bags" data-delta="-1" aria-label="Меньше багажа в этом рейсе">−</button>
            <output class="fc-bags"></output>
            <button type="button" class="counter-btn" data-fc="bags" data-delta="1" aria-label="Больше багажа в этом рейсе">+</button>
          </div>
        </div>
        <button class="btn btn-primary" type="button" data-add="${flight.id}">В корзину</button>
      </div>

      <details class="flight-details">
        <summary></summary>
        <ul class="service-list"></ul>
        <p class="airport fc-note" style="margin-top:10px"></p>
      </details>
    </article>`;
}

// Updates only the texts of ONE card (no re-render of the list, no re-sorting, other cards untouched)
function updateFlightCard(flight) {
  const card = document.querySelector(`.flight-card[data-id="${flight.id}"]`);
  if (!card) return;
  const s = state.search;
  const price = flightTotal(flight);
  card.querySelector(".flight-price strong").textContent = formatPrice(price.total);
  card.querySelector(".flight-price small").textContent =
    `за ${flight.passengers} пасс.${s.returnDate ? ", туда-обратно" : ""}`;
  card.querySelector(".fc-passengers").textContent = flight.passengers;
  card.querySelector(".fc-bags").textContent = flight.bags;
  card.querySelector("summary").textContent = `Что входит в «${CABINS[flight.cabin].name}»`;
  card.querySelector(".service-list").innerHTML = servicesHtml(flight.cabin);
  card.querySelector(".fc-note").textContent =
    `Билеты: ${formatPrice(price.tickets)}${price.baggage ? ` · платный багаж: ${formatPrice(price.baggage)}` : ""}. Время прилёта указано местное.`;
}

function renderFlights() {
  const container = $("#flights-list");
  if (state.flights.length === 0) {
    container.innerHTML = `<div class="empty-state">Рейсов на эти даты не найдено. Нажмите «Изменить поиск».</div>`;
    return;
  }
  const cheapestId = [...state.flights].sort((a, b) => flightTotal(a).total - flightTotal(b).total)[0].id;
  container.innerHTML = sortedFlights().map((f) => flightCardHtml(f, cheapestId)).join("");
  state.flights.forEach(updateFlightCard);
}

function setupFlightsList() {
  const container = $("#flights-list");
  const flightOf = (el) => {
    const card = el.closest(".flight-card");
    return card ? state.flights.find((f) => f.id === card.dataset.id) : undefined;
  };

  container.addEventListener("change", (event) => {
    const radio = event.target.closest("input[data-flight]");
    const flight = radio && flightOf(radio);
    if (!flight) return;
    flight.cabin = radio.value;
    updateFlightCard(flight);
  });

  container.addEventListener("click", (event) => {
    const counter = event.target.closest("button[data-fc]");
    if (counter) {
      const flight = flightOf(counter);
      if (!flight) return;
      const key = counter.dataset.fc;
      const [min, max] = key === "passengers" ? [1, MAX_PASSENGERS] : [0, MAX_BAGS];
      const next = flight[key] + Number(counter.dataset.delta);
      if (next < min || next > max) {
        showToast(key === "passengers" ? `Пассажиров может быть от ${min} до ${max}` : `Багажа может быть от ${min} до ${max} мест на человека`, true);
        return;
      }
      flight[key] = next;
      updateFlightCard(flight);
      return;
    }
    const add = event.target.closest("button[data-add]");
    if (add) addToCart(add.dataset.add);
  });
}

/* ---------- 6. PRICE CHARTS (SVG): week / month / year / days before ---------- */

const CHART_PERIODS = [
  { id: "week",   label: "Неделя",    title: "Цены на 7 дней подряд",               type: "bar" },
  { id: "month",  label: "Месяц",     title: "Цены на 30 дней подряд",              type: "line" },
  { id: "year",   label: "Год",       title: "Цены по месяцам на год вперёд",       type: "bar" },
  { id: "before", label: "До вылета", title: "За сколько дней до вылета покупать",  type: "line" },
];
const WEEKDAY_FACTOR = [1.06, 0.95, 0.93, 0.96, 1.0, 1.08, 1.03];   // Sunday ... Saturday
const WEEKDAY_SHORT = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

function axisLabel(value) {
  return value >= 1000 ? `${Math.round(value / 100) / 10}k` : String(Math.round(value));
}

// items = [{ label, value }], W/H = real size of the box, so the text is readable on phones too
function chartSvg(items, type, W = 600, H = 280) {
  const padL = 46, padR = 12, padT = 26, padB = 32;
  const values = items.map((i) => i.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const top = max * 1.1;
  const bottom = type === "line" ? Math.max(0, min * 0.85) : 0;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const step = plotW / items.length;
  const yOf = (v) => padT + plotH - ((v - bottom) / (top - bottom)) * plotH;
  const xOf = (i) => padL + step * i + step / 2;

  let grid = "";
  for (let i = 0; i <= 4; i++) {
    const v = bottom + ((top - bottom) * i) / 4;
    grid += `<line class="grid-line" x1="${padL}" x2="${W - padR}" y1="${yOf(v)}" y2="${yOf(v)}"/>
             <text x="${padL - 6}" y="${yOf(v) + 4}" text-anchor="end">${axisLabel(convert(v))}</text>`;
  }

  const classOf = (v) => (v === min ? "is-best" : v === max ? "is-worst" : "");
  let shapes = "";

  if (type === "bar") {
    const barW = Math.min(step * 0.64, 56);
    items.forEach((item, i) => {
      shapes += `<rect class="bar ${classOf(item.value)}" data-i="${i}" tabindex="0" role="button" aria-label="${item.label}: ${formatPrice(item.value)}" x="${xOf(i) - barW / 2}" y="${yOf(item.value)}" width="${barW}" height="${yOf(0) - yOf(item.value)}" rx="4"><title>${item.label}: ${formatPrice(item.value)}</title></rect>`;
      if (step >= 38) shapes += `<text class="value-label" x="${xOf(i)}" y="${yOf(item.value) - 5}" text-anchor="middle">${axisLabel(convert(item.value))}</text>`;
    });
  } else {
    const pts = items.map((item, i) => `${xOf(i)},${yOf(item.value)}`);
    shapes += `<polygon class="area" points="${xOf(0)},${yOf(bottom)} ${pts.join(" ")} ${xOf(items.length - 1)},${yOf(bottom)}"/>`;
    shapes += `<polyline class="line" points="${pts.join(" ")}"/>`;
    const r = items.length > 20 ? 3.5 : 5.5;
    items.forEach((item, i) => {
      shapes += `<circle class="dot ${classOf(item.value)}" data-i="${i}" cx="${xOf(i)}" cy="${yOf(item.value)}" r="${r}"/>`;
    });
    // invisible bigger circles: easy to hit with a finger
    items.forEach((item, i) => {
      shapes += `<circle class="hit" data-i="${i}" tabindex="0" role="button" aria-label="${item.label}: ${formatPrice(item.value)}" cx="${xOf(i)}" cy="${yOf(item.value)}" r="${Math.max(10, Math.min(16, step / 2))}"><title>${item.label}: ${formatPrice(item.value)}</title></circle>`;
    });
  }

  const every = Math.ceil(items.length / Math.max(2, Math.floor(plotW / 46)));   // do not overlap labels
  const labels = items.map((item, i) => (i % every === 0
    ? `<text x="${xOf(i)}" y="${H - 10}" text-anchor="middle">${item.label}</text>` : "")).join("");

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="График цен">${grid}${shapes}${labels}</svg>`;
}

// Builds the data of all four charts for the current search
function buildChartData(s) {
  const cabin = CABINS[s.cabin];
  const base = basePrice(s.origin, s.destination) * cabin.multiplier;
  const start = new Date(`${s.date}T00:00:00`);

  const daily = (count) => Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const iso = toInputDate(d);
    const noise = 0.96 + seededRandom(`${s.origin.code}-${s.destination.code}-${iso}`)() * 0.08;
    const value = Math.round(base * SEASON[d.getMonth()] * daysFactor(daysUntil(iso)) * WEEKDAY_FACTOR[d.getDay()] * noise);
    return { label: count <= 7 ? `${WEEKDAY_SHORT[d.getDay()]} ${d.getDate()}` : String(d.getDate()), value, iso, weekday: WEEKDAY_SHORT[d.getDay()] };
  });

  const year = Array.from({ length: 12 }, (_, i) => {
    const m = (start.getMonth() + i) % 12;
    return { label: MONTH_NAMES[m], value: Math.round(base * SEASON[m]), month: m, year: start.getFullYear() + Math.floor((start.getMonth() + i) / 12) };
  });

  const season = SEASON[start.getMonth()];
  const before = DAYS_BEFORE.map(([d, factor]) => ({ label: `${d} дн.`, value: Math.round(base * season * factor), days: d }));

  return { week: daily(7), month: daily(30), year, before };
}

function chartDetail(periodId, item, items) {
  const cheapest = Math.min(...items.map((i) => i.value));
  const diff = item.value - cheapest;
  const compare = diff === 0 ? "Это самая низкая цена на графике." : `Дороже минимума на ${formatPrice(diff)}.`;
  if (periodId === "year") return `${MONTH_FULL[item.month]} ${item.year}: ${formatPrice(item.value)} за 1 пассажира. ${compare}`;
  if (periodId === "before") {
    const buyBy = new Date(`${state.search.date}T00:00:00`);
    buyBy.setDate(buyBy.getDate() - item.days);
    const buyDate = toInputDate(buyBy);
    const when = buyDate < toInputDate(new Date())
      ? "Эта дата уже прошла, до вылета осталось меньше дней."
      : `Чтобы успеть по этой цене, купите билет до ${formatDate(buyDate)}.`;
    return `За ${item.days} дн. до вылета: ${formatPrice(item.value)} за 1 пассажира. ${when}`;
  }
  return `${formatDate(item.iso)} (${item.weekday}): ${formatPrice(item.value)} за 1 пассажира. ${compare}`;
}

function chartCardHtml(period, big) {
  return `
    <figure class="chart-card ${big ? "is-big" : ""}" data-period="${period.id}">
      <figcaption>${period.title}</figcaption>
      <div class="chart-box"></div>
      <p class="chart-detail" aria-live="polite"></p>
    </figure>`;
}

function drawChart(card) {
  const period = CHART_PERIODS.find((p) => p.id === card.dataset.period);
  const items = state.chartData[period.id];
  const box = card.querySelector(".chart-box");
  const W = Math.max(280, Math.round(box.clientWidth) || 600);
  const H = card.classList.contains("is-big") ? Math.round(Math.min(420, Math.max(260, W * 0.42))) : Math.round(Math.max(200, W * 0.55));
  box.innerHTML = chartSvg(items, period.type, W, H);
  const best = items.reduce((a, b) => (b.value < a.value ? b : a));
  card.querySelector(".chart-detail").textContent =
    `Дешевле всего: ${best.label} — ${formatPrice(best.value)}. Нажмите на ${period.type === "bar" ? "столбик" : "точку"}, чтобы увидеть подробности.`;
}

function drawAllCharts() { $$("#charts-area .chart-card").forEach(drawChart); }

function renderChartTabs() {
  const { period, split } = state.chartView;
  $("#chart-tabs").hidden = split;
  $("#chart-tabs").innerHTML = CHART_PERIODS.map((p) =>
    `<button type="button" class="seg-btn ${p.id === period ? "is-active" : ""}" data-period="${p.id}" aria-pressed="${p.id === period}">${p.label}</button>`).join("");
  const splitBtn = $("#chart-split");
  splitBtn.textContent = split ? "Объединить в один график" : "Разделить график";
  splitBtn.setAttribute("aria-pressed", String(split));
}

function renderChartArea() {
  const { period, split } = state.chartView;
  $("#charts-area").className = split ? "charts-grid" : "";
  $("#charts-area").innerHTML = split
    ? CHART_PERIODS.map((p) => chartCardHtml(p, false)).join("")
    : chartCardHtml(CHART_PERIODS.find((p) => p.id === period), true);
  drawAllCharts();
}

function renderCharts() {
  const s = state.search;
  if (!s) return;
  state.chartData = buildChartData(s);
  renderChartTabs();
  renderChartArea();
  $("#charts-summary").textContent =
    `${s.origin.name} → ${s.destination.name}, класс «${CABINS[s.cabin].name}», цена за 1 пассажира. Переключайте период или разделите график на четыре.`;
}

function setupChartControls() {
  // Period tabs: each button only changes the period of the chart
  $("#chart-tabs").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-period]");
    if (!button || !state.search) return;
    state.chartView.period = button.dataset.period;
    renderChartTabs();
    renderChartArea();
  });

  $("#chart-split").addEventListener("click", () => {
    if (!state.search) return;
    state.chartView.split = !state.chartView.split;
    renderChartTabs();
    renderChartArea();
  });

  // Click / Enter / Space on a bar or a dot
  const area = $("#charts-area");
  const show = (target) => {
    const shape = target.closest("[data-i]");
    const card = target.closest(".chart-card");
    if (!shape || !card) return;
    const items = state.chartData[card.dataset.period];
    const i = Number(shape.dataset.i);
    card.querySelectorAll(".is-selected").forEach((el) => el.classList.remove("is-selected"));
    card.querySelectorAll(`[data-i="${i}"]`).forEach((el) => el.classList.add("is-selected"));
    card.querySelector(".chart-detail").textContent = chartDetail(card.dataset.period, items[i], items);
  };
  area.addEventListener("click", (event) => show(event.target));
  area.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); show(event.target); }
  });

  // Phone turned or window resized: redraw with the new width
  let timer, lastWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (window.innerWidth !== lastWidth && state.search) drawAllCharts();
      lastWidth = window.innerWidth;
    }, 200);
  });
}

/* ---------- 7. CART ---------- */

const DEMO_MESSAGE = "Оплата картой недоступна: это демо-версия, купить билеты нельзя.";

const cartTotal = (item) => item.unit * item.passengers;

function saveCart() { saveJson("cart", state.cart); renderCart(); }

function addToCart(flightId) {
  const flight = state.flights.find((f) => f.id === flightId);
  if (!flight) return;
  const s = state.search;
  const price = flightTotal(flight);

  const item = {
    id: `${flight.id}-${flight.cabin}`,
    route: `${s.origin.name} → ${s.destination.name}`,
    date: s.date,
    returnDate: s.returnDate,
    airline: flight.airline,
    number: flight.number,
    time: `${formatClock(flight.departureMinutes)} – ${formatClock(flight.arrivalMinutes)}`,
    duration: formatDuration(flight.duration),
    cabinName: CABINS[flight.cabin].name,
    passengers: flight.passengers,
    bags: flight.bags,
    unit: price.total / flight.passengers,     // price for ONE passenger, rubles
  };

  state.cart = state.cart.filter((i) => i.id !== item.id);   // same flight + class is replaced
  state.cart.push(item);
  saveCart();
  showToast("Рейс добавлен в корзину");
}

function renderCart() {
  $("#cart-count").textContent = state.cart.length;
  const total = state.cart.reduce((sum, item) => sum + cartTotal(item), 0);
  const people = state.cart.reduce((sum, item) => sum + item.passengers, 0);
  $("#cart-total").textContent = formatPrice(total);
  $("#checkout").disabled = state.cart.length === 0;
  $("#clear-cart").disabled = state.cart.length === 0;
  $("#checkout-message").hidden = true;

  if (state.cart.length === 0) {
    $("#cart-items").innerHTML = `<div class="empty-state">Корзина пуста. Найдите рейс и нажмите «В корзину».</div>`;
    return;
  }

  $("#cart-items").innerHTML = state.cart.map((item) => `
    <div class="cart-item" data-id="${escapeHtml(item.id)}">
      <div class="cart-item-top"><span>${escapeHtml(item.route)}</span><span>${formatPrice(cartTotal(item))}</span></div>
      <small>${formatDate(item.date)}${item.returnDate ? ` – ${formatDate(item.returnDate)}` : ""} · ${escapeHtml(item.time)} · в пути ${escapeHtml(item.duration)}</small>
      <small>${escapeHtml(item.airline)} ${escapeHtml(item.number)} · ${escapeHtml(item.cabinName)} · багаж: ${item.bags}/чел. · ${formatPrice(item.unit)} за пассажира</small>
      <div class="cart-item-actions">
        <div class="mini-counter">
          <span>Пасс.</span>
          <button type="button" class="counter-btn" data-qty="-1" aria-label="Уменьшить число пассажиров">−</button>
          <output>${item.passengers}</output>
          <button type="button" class="counter-btn" data-qty="1" aria-label="Увеличить число пассажиров">+</button>
        </div>
        <button class="cart-remove" type="button" data-remove="${escapeHtml(item.id)}">Удалить</button>
      </div>
    </div>`).join("") +
    `<p class="cart-summary">Рейсов: ${state.cart.length} · пассажиров всего: ${people}</p>`;
}

function setupCart() {
  $("#open-cart").addEventListener("click", () => { renderCart(); openDialog($("#cart-dialog")); });

  $("#cart-items").addEventListener("click", (event) => {
    const row = event.target.closest(".cart-item");
    if (!row) return;
    const item = state.cart.find((i) => i.id === row.dataset.id);
    if (!item) return;

    if (event.target.closest("button[data-remove]")) {
      state.cart = state.cart.filter((i) => i !== item);
      saveCart();
      return;
    }
    const qty = event.target.closest("button[data-qty]");
    if (qty) {
      const next = item.passengers + Number(qty.dataset.qty);
      if (next < 1 || next > MAX_PASSENGERS) { showToast(`Пассажиров может быть от 1 до ${MAX_PASSENGERS}`, true); return; }
      item.passengers = next;
      saveCart();
    }
  });

  $("#clear-cart").addEventListener("click", () => { state.cart = []; saveCart(); });

  // Demo version: tickets cannot be bought
  $("#checkout").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    const box = $("#checkout-message");
    box.textContent = DEMO_MESSAGE;
    box.hidden = false;
    showToast(DEMO_MESSAGE, true);
  });
}

/* ---------- 8. REGISTRATION / LOGIN / PROFILE ---------- */

// We never store the plain password. We store a hash (this is a demo without a server).
async function hashPassword(password, email) {
  const text = email.toLowerCase() + ":" + password;
  if (window.crypto && window.crypto.subtle && window.TextEncoder) {
    const buffer = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  return hashPasswordBackup(password, email);
}

async function passwordMatches(password, email, storedHash) {
  const hash = storedHash.startsWith("f1:")
    ? await hashPasswordBackup(password, email)
    : await hashPassword(password, email);
  return hash === storedHash;
}

function hashPasswordBackup(password, email) {
  let hash = 2166136261;
  for (const char of email.toLowerCase() + ":" + password) {
    hash ^= char.charCodeAt(0);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return "f1:" + hash.toString(16);
}

const NAME_RE = /^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s-]+$/;     // letters only, no digits, 2+ symbols
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_RE = /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{8,}$/;

const cleanPhone = (text) => text.replace(/[\s()-]/g, "");
const isPhone = (text) => /^\+\d{10,15}$/.test(cleanPhone(text));

// 0..4: length, upper + lower case, digit, symbol
function passwordStrength(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-zа-яё]/.test(password) && /[A-ZА-ЯЁ]/.test(password)) score++;
  if (/\d/.test(password) && /[^A-Za-zА-Яа-яЁё\d]/.test(password)) score++;
  return Math.min(score, 4);
}

function renderStrength() {
  const level = passwordStrength($("#reg-password").value);
  const names = ["Надёжность пароля", "Слабый", "Средний", "Хороший", "Надёжный"];
  $("#strength-fill").style.width = `${level * 25}%`;
  $("#strength").dataset.level = level;
  $("#strength-text").textContent = names[level];
}

function renderUser() {
  const loggedIn = Boolean(state.user);
  $("#open-auth").hidden = loggedIn;
  $("#logout").hidden = !loggedIn;
  $("#user-badge").hidden = !loggedIn;
  if (loggedIn) $("#user-badge").textContent = `👤 ${state.user.name}`;
}

function showAuthTab(tab) {
  const isRegister = tab === "register";
  $("#register-form").hidden = !isRegister;
  $("#login-form").hidden = isRegister;
  $$(".auth-tab").forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
  });
}

function checkField(input, isOk, message) {
  setError(input, isOk ? "" : message);
  return isOk;
}

function setFormMessage(id, message) {
  const box = $(id);
  box.textContent = message;
  box.hidden = !message;
}

function finishLogin(user, dialog, greeting) {
  state.user = { name: user.name, email: user.email, phone: user.phone || "" };
  saveJson("session", state.user);
  closeDialog(dialog);
  renderUser();
  showToast(`${greeting}, ${user.name}!`);
}

function setupAuth() {
  const dialog = $("#auth-dialog");
  const registerForm = $("#register-form");
  const loginForm = $("#login-form");

  $("#open-auth").addEventListener("click", () => { showAuthTab("register"); openDialog(dialog); });
  $$(".auth-tab").forEach((button) => button.addEventListener("click", () => showAuthTab(button.dataset.tab)));
  $("#reg-password").addEventListener("input", renderStrength);

  $$(".password-toggle").forEach((button) => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.for);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Скрыть" : "Показать";
  }));

  // --- Registration ---
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage("#register-message", "");

    const name = $("#reg-name");
    const email = $("#reg-email");
    const phone = $("#reg-phone");
    const password = $("#reg-password");
    const password2 = $("#reg-password2");
    const terms = $("#reg-terms");
    const cleanEmail = email.value.trim().toLowerCase();
    const users = loadJson("users", []);

    const results = [
      checkField(name, NAME_RE.test(name.value.trim()), "Имя: только буквы, минимум 2 символа, без цифр."),
      checkField(email, EMAIL_RE.test(cleanEmail), "Введите почту в формате name@example.com."),
      checkField(phone, isPhone(phone.value), "Телефон в формате +77771234567 (10–15 цифр)."),
      checkField(password, PASSWORD_RE.test(password.value), "Пароль: минимум 8 символов, буква и цифра."),
      checkField(password2, password.value === password2.value, "Пароли не совпадают."),
      checkField(terms, terms.checked, "Нужно принять условия."),
    ];
    if (EMAIL_RE.test(cleanEmail) && users.some((u) => u.email === cleanEmail)) {
      setError(email, "Эта почта уже зарегистрирована. Откройте вкладку «Вход».");
      results.push(false);
    }
    if (results.includes(false)) return;

    try {
      const user = {
        name: name.value.trim(),
        email: cleanEmail,
        phone: cleanPhone(phone.value),
        hash: await hashPassword(password.value, cleanEmail),
        createdAt: new Date().toISOString(),
      };
      users.push(user);
      saveJson("users", users);
      registerForm.reset();
      renderStrength();
      finishLogin(user, dialog, "Добро пожаловать");
    } catch (error) {
      console.error(error);
      setFormMessage("#register-message", "Не удалось создать аккаунт. Проверьте, что браузер разрешает сохранение данных сайта.");
    }
  });

  // --- Login (5 wrong attempts = pause for 30 seconds) ---
  let failed = 0, lockedUntil = 0;
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFormMessage("#login-message", "");

    const email = $("#login-email");
    const password = $("#login-password");
    const cleanEmail = email.value.trim().toLowerCase();

    if (Date.now() < lockedUntil) {
      setFormMessage("#login-message", "Слишком много попыток. Подождите 30 секунд.");
      return;
    }
    const results = [
      checkField(email, EMAIL_RE.test(cleanEmail), "Введите почту в формате name@example.com."),
      checkField(password, Boolean(password.value), "Введите пароль."),
    ];
    if (results.includes(false)) return;

    try {
      const user = loadJson("users", []).find((u) => u.email === cleanEmail);
      if (!user || !(await passwordMatches(password.value, cleanEmail, user.hash))) {
        failed++;
        if (failed >= 5) { lockedUntil = Date.now() + 30000; failed = 0; }
        setError(password, "Неверная почта или пароль.");
        return;
      }
      failed = 0;
      loginForm.reset();
      finishLogin(user, dialog, "С возвращением");
    } catch (error) {
      console.error(error);
      setFormMessage("#login-message", "Не удалось войти. Попробуйте ещё раз.");
    }
  });

  $("#logout").addEventListener("click", () => {
    state.user = null;
    saveJson("session", null);
    renderUser();
    showToast("Вы вышли из аккаунта");
  });
}

function setupProfile() {
  const dialog = $("#profile-dialog");
  const name = $("#prof-name");
  const phone = $("#prof-phone");
  const delButton = $("#delete-account");
  let confirmTimer;

  const resetDelete = () => { clearTimeout(confirmTimer); delButton.textContent = "Удалить аккаунт"; delete delButton.dataset.sure; };

  $("#user-badge").addEventListener("click", () => {
    if (!state.user) return;
    const stored = loadJson("users", []).find((u) => u.email === state.user.email) || state.user;
    $("#prof-email").value = state.user.email;
    name.value = stored.name;
    phone.value = stored.phone || "";
    $("#prof-since").textContent = stored.createdAt ? `Аккаунт создан ${formatDate(stored.createdAt.slice(0, 10))}` : "";
    setError(name, ""); setError(phone, ""); setFormMessage("#profile-message", ""); resetDelete();
    openDialog(dialog);
  });

  $("#profile-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const ok = [
      checkField(name, NAME_RE.test(name.value.trim()), "Имя: только буквы, минимум 2 символа, без цифр."),
      checkField(phone, isPhone(phone.value), "Телефон в формате +77771234567 (10–15 цифр)."),
    ];
    if (ok.includes(false)) return;
    const users = loadJson("users", []);
    const user = users.find((u) => u.email === state.user.email);
    if (user) { user.name = name.value.trim(); user.phone = cleanPhone(phone.value); saveJson("users", users); }
    state.user = { ...state.user, name: name.value.trim(), phone: cleanPhone(phone.value) };
    saveJson("session", state.user);
    renderUser();
    closeDialog(dialog);
    showToast("Профиль сохранён");
  });

  // Two clicks are needed to delete the account (no browser confirm() window)
  delButton.addEventListener("click", () => {
    if (!delButton.dataset.sure) {
      delButton.dataset.sure = "1";
      delButton.textContent = "Нажмите ещё раз, чтобы удалить";
      confirmTimer = setTimeout(resetDelete, 4000);
      return;
    }
    saveJson("users", loadJson("users", []).filter((u) => u.email !== state.user.email));
    state.user = null;
    saveJson("session", null);
    resetDelete();
    renderUser();
    closeDialog(dialog);
    showToast("Аккаунт удалён");
  });
}

/* ---------- 9. POPULAR DESTINATIONS ---------- */

// Real photos from Wikimedia Commons (free licences). Found in the browser, saved after the first load.
// The search takes only horizontal JPEG photos of good size, without logos / maps / interiors.
const photoCache = loadJson("photos2", {});
const BAD_TITLE = /logo|map|flag|diagram|plan|icon|interior|night|coat|sign|panorama of/i;
const PHOTO_FILTERS = ['incategory:"Featured pictures on Wikimedia Commons"', 'incategory:"Quality images"', ""];

async function findPhoto(words) {
  for (const filter of PHOTO_FILTERS) {
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search" +
      `&gsrnamespace=6&gsrlimit=30&gsrsearch=${encodeURIComponent(`${words} ${filter}`.trim())}` +
      "&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=960";
    const data = await (await fetch(url)).json();
    const pages = Object.values((data.query && data.query.pages) || {}).sort((x, y) => x.index - y.index);
    for (const page of pages) {
      const info = page.imageinfo && page.imageinfo[0];
      if (!info || info.mime !== "image/jpeg" || info.width < 1200 || BAD_TITLE.test(page.title)) continue;
      const ratio = info.width / info.height;
      if (ratio >= 1.3 && ratio <= 2 && info.thumburl) return info.thumburl;
    }
  }
  return null;
}

async function loadPhotos() {
  if (typeof fetch !== "function") return;
  const jobs = [...DESTINATIONS.map((d) => [d.code, d.photo])]
    .filter(([key]) => !photoCache[key]);
  await Promise.all(jobs.map(async ([key, words]) => {
    try { const url = await findPhoto(words); if (url) photoCache[key] = url; }
    catch (error) { /* no internet or blocked: the local picture stays */ }
  }));
  if (jobs.length) saveJson("photos2", photoCache);
  renderDestinations();
}

// Price "from" is counted from the city in the "Откуда" field (Алматы if it is empty)
function renderDestinations() {
  const origin = findCity(originInput.value) || CITIES.find((c) => c.code === "ALA");
  const chosen = findCity(destinationInput.value);
  $("#dest-grid").innerHTML = DESTINATIONS.map((d) => {
    const city = CITIES.find((c) => c.code === d.code);
    const from = city.code === origin.code ? null : basePrice(origin, city) * SEASON[new Date().getMonth()];
    return `
      <button type="button" class="dest-card ${chosen && chosen.code === d.code ? "is-selected" : ""}" data-code="${d.code}" aria-label="${d.country}: лететь в ${city.name}">
        <img src="${photoCache[d.code] || d.img}" data-fallback="${d.img}" alt="${d.country}, ${city.name}" width="640" height="400" loading="lazy" referrerpolicy="no-referrer">
        <span class="dest-info">
          <strong>${d.country}</strong>
          <small>${city.name} · ${d.note}</small>
          <em>${from ? `от ${formatPrice(from)}` : "Вы здесь"}</em>
        </span>
      </button>`;
  }).join("");
}

function setupDestinations() {
  $("#dest-grid").addEventListener("click", (event) => {
    const card = event.target.closest(".dest-card");
    if (!card) return;
    const city = CITIES.find((c) => c.code === card.dataset.code);
    const origin = findCity(originInput.value);
    if (origin && origin.code === city.code) {
      showToast("Вы уже вылетаете из этого города — выберите другое направление", true);
      return;
    }
    destinationInput.value = cityLabel(city);
    setError(destinationInput, "");
    renderDestinations();
    $("#search-section").scrollIntoView({ behavior: "smooth" });
    showToast(`Направление: ${city.name}. Выберите дату и нажмите «Найти билеты»`);
  });
  // Photo did not load -> back to the local picture
  $("#dest-grid").addEventListener("error", (event) => {
    const img = event.target;
    if (img.tagName === "IMG" && img.dataset.fallback && !img.src.endsWith(img.dataset.fallback)) {
      delete photoCache[DESTINATIONS.find((d) => d.img === img.dataset.fallback).code];
      img.src = img.dataset.fallback;
    }
  }, true);
  [originInput, destinationInput].forEach((input) => {
    input.addEventListener("change", renderDestinations);
    input.addEventListener("input", renderDestinations);
  });
}

/* ---------- 10. CURRENCY + START ---------- */

function setupCurrency() {
  const select = $("#currency");
  select.value = state.currency in CURRENCIES ? state.currency : "RUB";
  state.currency = select.value;

  select.addEventListener("change", () => {
    state.currency = select.value;
    saveJson("currency", state.currency);
    if (state.search) { state.flights.forEach(updateFlightCard); renderCharts(); }
    renderCart();
    renderDestinations();
    showToast(`Валюта: ${select.options[select.selectedIndex].text}`);
  });
}

function setupDialogs() {
  $$("[data-close]").forEach((button) =>
    button.addEventListener("click", () => closeDialog(document.getElementById(button.dataset.close))));
  $$("dialog").forEach((dialog) =>
    dialog.addEventListener("click", (event) => { if (event.target === dialog) closeDialog(dialog); }));
}

function setupNavCharts() {
  $("#nav-charts").addEventListener("click", (event) => {
    if ($("#charts-section").hidden) {
      event.preventDefault();
      showToast("Сначала найдите билеты — графики построятся для вашего маршрута", true);
    }
  });
}

// Old carts (saved by the previous version) are repaired, broken ones are dropped
function normalizeCart() {
  state.cart = (Array.isArray(state.cart) ? state.cart : []).map((i) => ({
    ...i,
    passengers: Math.min(MAX_PASSENGERS, Math.max(1, Number(i.passengers) || 1)),
    unit: Number.isFinite(i.unit) ? i.unit : (Number(i.total) || 0) / (Number(i.passengers) || 1),
  })).filter((i) => i.id && Number.isFinite(i.unit));
}

// Each step runs separately: if one of them breaks, the others still work (see the console, key F12).
[
  fillCabinButtons, renderClassCards, setupCityPickers, setupCounters, setupDates, setupSwap,
  setupSearchForm, setupFlightsList, setupChartControls, setupCart, setupAuth, setupProfile,
  setupCurrency, setupDialogs, setupNavCharts, setupDestinations,
  normalizeCart, renderCart, renderUser, renderStrength, renderDestinations, loadPhotos,
].forEach((step) => {
  try { step(); } catch (error) { console.error(`Ошибка в ${step.name}:`, error); }
});
