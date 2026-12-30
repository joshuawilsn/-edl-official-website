/* BEHAVIOUR: page switching, shopping bag and buttons. */
const $ = s => document.querySelector(s);
const app = $("#app");

/* ---------- Page switching ---------- */
const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("on");
    reveal.unobserve(entry.target);
  }
}));
document.documentElement.classList.add("js");

function closeMenu() {
  $("#nav").classList.remove("open");
  $("#menu").setAttribute("aria-expanded", false);
}

function route() {
  // The address looks like #/product/motion-tee
  const [, page = "", id] = location.hash.split("/");
  const name = pages[page] ? page : "home";
  app.innerHTML = pages[name](id);

  const product = name === "product" ? get(id) : null;
  const title = name === "product" ? (product ? product.name : "Not found") : name[0].toUpperCase() + name.slice(1);
  document.title = title + " | Energy Distribution Label";
  $('meta[name=description]').content = name === "product"
    ? (product ? product.description : "")
    : title + ": Energy Distribution Label, a study of energy through garments.";

  const current = "#/" + (page === "product" ? "collections" : page);
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  closeMenu();
  document.querySelectorAll(".r").forEach(el => reveal.observe(el));
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}

/* ---------- Shopping bag ---------- */
let bag = [];
try { bag = JSON.parse(localStorage.edlBag || "[]"); } catch {}

function drawBag() {
  try { localStorage.edlBag = JSON.stringify(bag); } catch {}
  $("#count").textContent = bag.reduce((total, item) => total + item.q, 0);
  const lines = bag.map((item, n) => `<p><b>${(get(item.id) || {}).name || item.id}</b><br>${item.colour}, ${item.size}, quantity ${item.q}<br><button data-remove="${n}">Remove one</button></p>`).join("");
  const checkout = CONFIG.checkoutUrl && bag.length
    ? `<a class="btn solid" href="${CONFIG.checkoutUrl}">Go to checkout</a>`
    : `<button disabled>Checkout not yet open</button>`;
  $("#bag").innerHTML = `<div class="stack"><button data-close>Close</button><h2>Your bag</h2>${lines || "<p>Your bag is empty. Choose a garment from Collections.</p>"}${checkout}</div>`;
}

function addToBag(id) {
  const chosen = kind => $(`[data-pick=${kind}][aria-pressed=true]`).textContent;
  const colour = chosen("colour"), size = chosen("size");
  const same = bag.find(i => i.id === id && i.colour === colour && i.size === size);
  if (same) same.q++;
  else bag.push({ id, colour, size, q: 1 });
  drawBag();
  $("#msg").textContent = "Added to bag.";
}

/* ---------- Buttons ---------- */
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  // Highlight this button and clear its neighbours
  const press = () => button.parentElement.querySelectorAll("button")
    .forEach(b => b.setAttribute("aria-pressed", b === button));

  if (button.id === "menu") button.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
  if (button.id === "bagBtn") $("#bag").showModal();
  if ("close" in data) $("#bag").close();
  if (data.pick) press();
  if (data.lab) { press(); $("#panel").innerHTML = lab(+data.lab); }
  if (data.view) {
    press();
    const product = get(data.id);
    $("#shot").innerHTML = visual(product.images[data.view], product.name, "", "In formulation");
  }
  if (data.add) addToBag(data.add);
  if (data.remove) {
    if (--bag[data.remove].q < 1) bag.splice(data.remove, 1);
    drawBag();
  }
});

/* ---------- Newsletter ---------- */
document.addEventListener("submit", async event => {
  event.preventDefault();
  const message = $("#msg");
  if (!CONFIG.newsletterEndpoint) {
    message.textContent = "Sign-up is not open yet. Your email was not saved.";
    return;
  }
  try {
    const reply = await fetch(CONFIG.newsletterEndpoint, { method: "POST", body: new FormData(event.target), headers: { Accept: "application/json" } });
    if (!reply.ok) throw 0;
    message.textContent = "Subscribed.";
    event.target.reset();
  } catch {
    message.textContent = "Sign-up failed. Try again.";
  }
});

/* ---------- Other ---------- */
addEventListener("scroll", () => {
  const done = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
  $("#line").style.transform = `scaleX(${done})`;
}, { passive: true });
addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
addEventListener("input", e => {
  if (e.target.id !== "v") return;
  const speed = e.target.value;
  $("#ke").textContent = `Speed ×${speed} = energy ×${speed * speed}`;
});
addEventListener("hashchange", route);
drawBag();
route();
