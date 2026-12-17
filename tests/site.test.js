// Автотесты сайта. Запуск: npm install && npm test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");
const { webcrypto } = require("node:crypto");

const http = require("node:http");

const ROOT = path.join(__dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };

// Tiny static server: the site is opened like on Vercel, files are loaded by http
const server = http.createServer((req, res) => {
  const name = decodeURIComponent(req.url.split("?")[0]);
  const file = path.join(ROOT, name === "/" ? "index.html" : name);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
  res.end(fs.readFileSync(file));
});
const serverReady = new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
test.after(() => server.close());

// Opens a fresh copy of the site (clean localStorage) and returns { window, document, errors }
async function openSite() {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", (e) => errors.push(e.message));
  virtualConsole.on("error", (e) => errors.push(String(e)));
  await serverReady;
  const dom = await JSDOM.fromURL(`http://127.0.0.1:${server.address().port}/`, {
    runScripts: "dangerously",
    resources: "usable",
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      window.HTMLElement.prototype.scrollIntoView = () => {};        // jsdom has no scrolling
      window.TextEncoder = TextEncoder;
      Object.defineProperty(window.crypto, "subtle", { value: webcrypto.subtle });
    },
  });
  await new Promise((resolve) => dom.window.addEventListener("load", resolve));
  const { window } = dom;
  const $ = (s) => window.document.querySelector(s);
  const $$ = (s) => Array.from(window.document.querySelectorAll(s));
  const click = (el) => el.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
  const type = (el, value) => { el.value = value; el.dispatchEvent(new window.Event("input", { bubbles: true })); };
  const wait = (ms = 0) => new Promise((r) => setTimeout(r, ms));
  const isoIn = (days) => { const d = new Date(); d.setDate(d.getDate() + days); const p = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
  return { window, $, $$, click, type, wait, isoIn, errors };
}

// Fills the search form and waits for the results
async function search(site, from = "Алматы", to = "Стамбул", days = 20) {
  site.type(site.$("#origin"), from);
  site.type(site.$("#destination"), to);
  site.$("#departure").value = site.isoIn(days);
  site.$("#search-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true }));
  await site.wait(800);
}

test("страница открывается без ошибок в консоли", async () => {
  const site = await openSite();
  assert.deepEqual(site.errors, []);
  assert.ok(site.$("#search-form"));
  assert.equal(site.$$(".class-card").length, 3);
});

test("файлы: у всех направлений есть картинка, viewport и адаптивные правила на месте", () => {
  const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
  const imgs = [...app.matchAll(/img: "([^"]+)"/g)].map((m) => m[1]);
  assert.equal(imgs.length, 8);
  imgs.forEach((f) => assert.ok(fs.existsSync(path.join(ROOT, f)), `нет файла ${f}`));
  const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1/);
  const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
  ["1024px", "860px", "520px"].forEach((w) => assert.ok(css.includes(`max-width: ${w}`), `нет media ${w}`));
  assert.match(css, /\.header-inner \{[^}]*align-items: center/);        // шапка по центру
});

test("популярные направления: 8 карточек, клик подставляет город и не трогает остальные поля", async () => {
  const site = await openSite();
  const cards = site.$$(".dest-card");
  assert.equal(cards.length, 8);
  cards.forEach((c) => assert.ok(c.querySelector("img").getAttribute("src").startsWith("images/")));

  site.type(site.$("#origin"), "Алматы (ALA)");
  site.$("#departure").value = site.isoIn(10);
  site.click(site.$('input[name="cabin"][value="business"]'));
  site.click(site.$('.dest-card[data-code="DXB"]'));
  assert.equal(site.$("#destination").value, "Дубай (DXB)");
  assert.equal(site.$("#origin").value, "Алматы (ALA)");
  assert.equal(site.$("#departure").value, site.isoIn(10));
  assert.equal(site.$('input[name="cabin"]:checked').value, "business");

  site.click(site.$('.dest-card[data-code="CDG"]'));                   // второй клик меняет пункт назначения
  assert.equal(site.$("#destination").value, "Париж (CDG)");
  assert.equal(site.$$(".dest-card.is-selected").length, 1);
});

test("нельзя выбрать направление, совпадающее с городом вылета", async () => {
  const site = await openSite();
  site.type(site.$("#origin"), "Стамбул (IST)");
  site.click(site.$('.dest-card[data-code="IST"]'));
  assert.equal(site.$("#destination").value, "");
});

test("поиск: пустая форма даёт ошибки, верная форма — 6 рейсов и графики", async () => {
  const site = await openSite();
  site.$("#search-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true }));
  assert.equal(site.$("#origin-error").hidden, false);
  assert.equal(site.$("#results-section").hidden, true);

  await search(site);
  assert.equal(site.$$(".flight-card").length, 6);
  assert.equal(site.$("#charts-section").hidden, false);
  assert.deepEqual(site.errors, []);
});

test("кнопки в карточках рейсов работают независимо друг от друга", async () => {
  const site = await openSite();
  await search(site);
  const cards = site.$$(".flight-card");
  const [a, b] = cards;
  const priceB = b.querySelector(".flight-price strong").textContent;
  const orderBefore = cards.map((c) => c.dataset.id);

  site.click(a.querySelector('input[value="business"]'));
  site.click(a.querySelector('[data-fc="passengers"][data-delta="1"]'));
  site.click(a.querySelector('[data-fc="bags"][data-delta="1"]'));

  assert.equal(a.querySelector(".fc-passengers").textContent, "2");
  assert.equal(a.querySelector(".fc-bags").textContent, "1");
  assert.equal(b.querySelector(".fc-passengers").textContent, "1");
  assert.equal(b.querySelector(".fc-bags").textContent, "0");
  assert.equal(b.querySelector('input[value="economy"]').checked, true);
  assert.equal(b.querySelector(".flight-price strong").textContent, priceB);
  assert.deepEqual(site.$$(".flight-card").map((c) => c.dataset.id), orderBefore, "карточки не должны перемешиваться");
  // форма поиска тоже не изменилась
  assert.equal(site.$("#passengers-value").textContent, "1");
  assert.equal(site.$('input[name="cabin"]:checked').value, "economy");
});

test("графики: недельный, месячный, годовой, переключение и разделение", async () => {
  const site = await openSite();
  await search(site);
  const points = () => site.$$("#charts-area [data-i]").length;
  const tab = (id) => site.$(`#chart-tabs [data-period="${id}"]`);

  assert.equal(site.$$("#charts-area .chart-card").length, 1);
  assert.equal(points(), 7);                                    // неделя (столбцы)
  site.click(tab("month"));
  assert.equal(site.$$("#charts-area circle.dot").length, 30);  // месяц
  site.click(tab("year"));
  assert.equal(points(), 12);                                   // год
  assert.equal(tab("year").getAttribute("aria-pressed"), "true");
  assert.equal(tab("week").getAttribute("aria-pressed"), "false");

  site.click(site.$("#chart-split"));                           // разделить
  assert.equal(site.$$("#charts-area .chart-card").length, 4);
  assert.equal(site.$("#chart-tabs").hidden, true);
  site.click(site.$("#chart-split"));                           // объединить
  assert.equal(site.$$("#charts-area .chart-card").length, 1);

  site.click(site.$('#charts-area [data-i="2"]'));              // клик по столбику
  assert.match(site.$(".chart-detail").textContent, /за 1 пассажира/);
});

test("валюта пересчитывает цены карточек, направлений и графиков", async () => {
  const site = await openSite();
  await search(site);
  const rub = site.$(".flight-price strong").textContent;
  const sel = site.$("#currency");
  sel.value = "USD";
  sel.dispatchEvent(new site.window.Event("change"));
  assert.match(site.$(".flight-price strong").textContent, /^\$/);
  assert.notEqual(site.$(".flight-price strong").textContent, rub);
  assert.match(site.$(".dest-info em").textContent, /\$/);
});

test("корзина: добавить, изменить число пассажиров, удалить, очистить", async () => {
  const site = await openSite();
  await search(site);
  const [a, b] = site.$$(".flight-card");
  site.click(a.querySelector("[data-add]"));
  site.click(b.querySelector("[data-add]"));
  assert.equal(site.$("#cart-count").textContent, "2");

  site.click(site.$("#open-cart"));
  assert.equal(site.$$(".cart-item").length, 2);
  const row = site.$(".cart-item");
  const unit = site.$("#cart-total").textContent;
  site.click(row.querySelector('[data-qty="1"]'));
  assert.equal(site.$(".cart-item output").textContent, "2");
  assert.notEqual(site.$("#cart-total").textContent, unit);
  assert.equal(JSON.parse(site.window.localStorage.getItem("cart")).length, 2);   // сохранено

  site.click(site.$(".cart-item [data-remove]"));
  assert.equal(site.$$(".cart-item").length, 1);
  site.click(site.$("#clear-cart"));
  assert.equal(site.$("#cart-count").textContent, "0");
  assert.equal(site.$("#checkout").disabled, true);
});

test("оплата: билеты купить нельзя, сообщение про демо-версию, корзина не очищается", async () => {
  const site = await openSite();
  await search(site);
  site.click(site.$(".flight-card [data-add]"));
  site.click(site.$("#open-cart"));
  assert.match(site.$(".demo-notice").textContent, /Демо-версия/);
  site.click(site.$("#checkout"));
  assert.equal(site.$("#checkout-message").hidden, false);
  assert.match(site.$("#checkout-message").textContent, /картой недоступна.*демо-версия/);
  assert.equal(site.$("#cart-count").textContent, "1");
  assert.equal(site.window.localStorage.getItem("orders"), null);
});

test("регистрация: проверки полей, успешный вход, повтор почты, выход", async () => {
  const site = await openSite();
  site.click(site.$("#open-auth"));
  const submit = async () => { site.$("#register-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true })); await site.wait(20); };

  await submit();                                                // всё пусто
  ["reg-name", "reg-email", "reg-phone", "reg-password", "reg-terms"].forEach((id) =>
    assert.equal(site.$(`#${id}-error`).hidden, false, id));

  site.type(site.$("#reg-name"), "Ivan123");
  site.type(site.$("#reg-email"), "bad-email");
  site.type(site.$("#reg-phone"), "12345");
  site.type(site.$("#reg-password"), "short");
  site.type(site.$("#reg-password2"), "other");
  await submit();
  ["reg-name", "reg-email", "reg-phone", "reg-password", "reg-password2", "reg-terms"].forEach((id) =>
    assert.equal(site.$(`#${id}-error`).hidden, false, id));
  assert.equal(site.window.localStorage.getItem("users"), null);

  site.type(site.$("#reg-name"), "Стас");
  site.type(site.$("#reg-email"), "Stas@Example.com");
  site.type(site.$("#reg-phone"), "+7 777 123 45 67");
  site.type(site.$("#reg-password"), "Strong-pass-2026");
  site.type(site.$("#reg-password2"), "Strong-pass-2026");
  assert.equal(site.$("#strength").dataset.level, "4");
  site.$("#reg-terms").checked = true;
  await submit();

  assert.equal(site.$("#user-badge").hidden, false);
  assert.match(site.$("#user-badge").textContent, /Стас/);
  const users = JSON.parse(site.window.localStorage.getItem("users"));
  assert.equal(users[0].email, "stas@example.com");
  assert.equal(users[0].phone, "+77771234567");
  assert.ok(!JSON.stringify(users).includes("Strong-pass"), "пароль не должен храниться открытым текстом");

  site.click(site.$("#logout"));
  assert.equal(site.$("#open-auth").hidden, false);

  // повторная регистрация с той же почтой
  site.click(site.$("#open-auth"));
  site.type(site.$("#reg-name"), "Стас"); site.type(site.$("#reg-email"), "stas@example.com");
  site.type(site.$("#reg-phone"), "+77771234567"); site.type(site.$("#reg-password"), "Strong-pass-2026");
  site.type(site.$("#reg-password2"), "Strong-pass-2026"); site.$("#reg-terms").checked = true;
  await submit();
  assert.match(site.$("#reg-email-error").textContent, /уже зарегистрирована/);
});

test("вход и профиль: неверный пароль, верный пароль, смена имени, удаление аккаунта", async () => {
  const site = await openSite();
  const fill = async (id, val) => site.type(site.$(id), val);
  site.click(site.$("#open-auth"));
  await fill("#reg-name", "Анна"); await fill("#reg-email", "anna@mail.com"); await fill("#reg-phone", "+77001112233");
  await fill("#reg-password", "Password1"); await fill("#reg-password2", "Password1"); site.$("#reg-terms").checked = true;
  site.$("#register-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true }));
  await site.wait(30);
  site.click(site.$("#logout"));

  site.click(site.$("#open-auth"));
  site.click(site.$('.auth-tab[data-tab="login"]'));
  const login = async (email, pass) => {
    await fill("#login-email", email); await fill("#login-password", pass);
    site.$("#login-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true }));
    await site.wait(30);
  };
  await login("anna@mail.com", "wrong-pass1");
  assert.match(site.$("#login-password-error").textContent, /Неверная/);
  assert.equal(site.$("#user-badge").hidden, true);
  await login("anna@mail.com", "Password1");
  assert.equal(site.$("#user-badge").hidden, false);

  site.click(site.$("#user-badge"));                              // профиль
  assert.equal(site.$("#prof-email").value, "anna@mail.com");
  site.type(site.$("#prof-name"), "Анна Мария");
  site.$("#profile-form").dispatchEvent(new site.window.Event("submit", { bubbles: true, cancelable: true }));
  assert.match(site.$("#user-badge").textContent, /Анна Мария/);

  site.click(site.$("#user-badge"));
  site.click(site.$("#delete-account"));                          // первый клик — только подтверждение
  assert.equal(JSON.parse(site.window.localStorage.getItem("users")).length, 1);
  site.click(site.$("#delete-account"));
  assert.equal(JSON.parse(site.window.localStorage.getItem("users")).length, 0);
  assert.equal(site.$("#open-auth").hidden, false);
});

test("в консоли нет ошибок после полного сценария", async () => {
  const site = await openSite();
  await search(site, "Москва", "Париж", 45);
  site.click(site.$(".flight-card [data-add]"));
  site.click(site.$('#chart-tabs [data-period="before"]'));
  site.click(site.$("#chart-split"));
  assert.deepEqual(site.errors, []);
});
