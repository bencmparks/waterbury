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
