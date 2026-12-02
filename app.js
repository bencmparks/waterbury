const listings = [
  { name:"Mountain Spring Retreat", loc:"11004 Mountain Spg Dr, Glen Allen, VA", type:"Cabins", beds:3, guests:6, price:250, rating:4.9, emoji:"🏔️", bg:"#90a4ae,#37474f" },
];
const types = ["All"];
let type = "All";

const $ = id => document.getElementById(id);
const grid = $("grid"), chips = $("chips"), look = $("look");

function setLook(name) {
  document.documentElement.dataset.look = name;
  document.body.dataset.look = name;
  look.value = name;
  localStorage.setItem("look", name);
}
look.addEventListener("change", () => setLook(look.value));
setLook(localStorage.getItem("look") || "coral");

function render() {
  const q = $("q").value.trim().toLowerCase();
  const g = +$("guests").value || 1;
  const list = listings.filter(l =>
    (type === "All" || l.type === type) &&
    l.guests >= g &&
    (l.name + " " + l.loc).toLowerCase().includes(q));
  $("count").textContent = `${list.length} stay${list.length === 1 ? "" : "s"}`;
  grid.innerHTML = list.map(l => `
    <article class="card" data-i="${listings.indexOf(l)}" tabindex="0">
      <div class="photo" style="background:linear-gradient(135deg,${l.bg.split(",")[0]},${l.bg.split(",")[1]})">
        ${l.emoji}<button class="heart" aria-label="Save">♡</button>
      </div>
      <div class="info">
        <span class="rating">★ ${l.rating}</span>
        <h3>${l.name}</h3>
        <p class="meta">${l.loc}</p>
        <p class="meta">${l.beds} bed${l.beds > 1 ? "s" : ""} · sleeps ${l.guests}</p>
        <p class="price"><b>$${l.price}</b> / night</p>
      </div>
    </article>`).join("");
}

chips.innerHTML = types.map(t => `<button class="chip${t === type ? " active" : ""}">${t}</button>`).join("");
chips.addEventListener("click", e => {
  if (!e.target.classList.contains("chip")) return;
  type = e.target.textContent;
  [...chips.children].forEach(c => c.classList.toggle("active", c === e.target));
  render();
});
grid.addEventListener("click", e => {
  if (e.target.classList.contains("heart")) {
    e.target.textContent = e.target.textContent === "♡" ? "♥" : "♡";
    return;
  }
  const card = e.target.closest(".card");
  if (card) openModal(listings[+card.dataset.i]);
});
grid.addEventListener("keydown", e => {
  const card = e.target.closest(".card");
  if (card && e.key === "Enter") openModal(listings[+card.dataset.i]);
});

const modal = $("modal");
function openModal(l) {
  const mapUrl = "https://maps.google.com/maps?q=" + encodeURIComponent(l.loc) + "&output=embed";
  const dirUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(l.loc);
  $("modal-body").innerHTML = `
    <div class="photo" style="background:linear-gradient(135deg,${l.bg.split(",")[0]},${l.bg.split(",")[1]})">${l.emoji}</div>
    <div class="info">
      <span class="rating">★ ${l.rating}</span>
      <h2>${l.name}</h2>
      <p class="meta">${l.loc}</p>
      <p class="meta">${l.beds} bed${l.beds > 1 ? "s" : ""} · sleeps ${l.guests}</p>
      <p class="price"><b>$${l.price}</b> / night</p>
      <iframe class="map" src="${mapUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map of ${l.loc}"></iframe>
      <p><a class="btn" href="${dirUrl}" target="_blank" rel="noopener">Open in Google Maps</a></p>
    </div>`;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeModal() { modal.hidden = true; document.body.style.overflow = ""; }
$("close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
$("search").addEventListener("submit", e => { e.preventDefault(); render(); });
$("q").addEventListener("input", render);
render();
