const listings = [
  { name:"Lakeside Cabin", loc:"Lake Tahoe, CA", type:"Cabins", beds:3, guests:6, price:240, rating:4.9, emoji:"🏕️", bg:"#6aa84f,#274e13" },
  { name:"Oceanfront Villa", loc:"Malibu, CA", type:"Beach", beds:4, guests:8, price:520, rating:4.8, emoji:"🏖️", bg:"#4fc3f7,#0277bd" },
  { name:"Downtown Loft", loc:"New York, NY", type:"City", beds:1, guests:2, price:180, rating:4.7, emoji:"🌆", bg:"#9575cd,#4527a0" },
  { name:"Mountain Chalet", loc:"Aspen, CO", type:"Cabins", beds:5, guests:10, price:610, rating:5.0, emoji:"🏔️", bg:"#90a4ae,#37474f" },
  { name:"Desert Retreat", loc:"Sedona, AZ", type:"Unique", beds:2, guests:4, price:210, rating:4.6, emoji:"🌵", bg:"#ffb74d,#e65100" },
  { name:"Bayview Cottage", loc:"Waterbury, CT", type:"Beach", beds:2, guests:4, price:150, rating:4.8, emoji:"⛵", bg:"#4db6ac,#00695c" },
  { name:"Treehouse Escape", loc:"Portland, OR", type:"Unique", beds:1, guests:2, price:130, rating:4.9, emoji:"🌳", bg:"#aed581,#33691e" },
  { name:"Historic Brownstone", loc:"Boston, MA", type:"City", beds:3, guests:6, price:290, rating:4.5, emoji:"🏙️", bg:"#e57373,#b71c1c" },
  { name:"Ski-In Lodge", loc:"Stowe, VT", type:"Cabins", beds:4, guests:8, price:380, rating:4.8, emoji:"⛷️", bg:"#81d4fa,#01579b" },
];
const types = ["All", "Cabins", "Beach", "City", "Unique"];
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
    <article class="card">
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
  if (e.target.classList.contains("heart"))
    e.target.textContent = e.target.textContent === "♡" ? "♥" : "♡";
});
$("search").addEventListener("submit", e => { e.preventDefault(); render(); });
$("q").addEventListener("input", render);
render();
