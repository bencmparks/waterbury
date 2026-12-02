// Edit this block to update the whole site.
const PROPERTY = {
  name: "Mountain Spring Retreat",
  tagline: "A relaxing getaway in Glen Allen, VA.",
  address: "11004 Mountain Spg Dr, Glen Allen, VA",
  description: "Add a short description of your place here: the space, the neighborhood and what makes a stay special.",
  beds: 3, baths: 2, guests: 6,
  price: 250, cleaningFee: 75, serviceRate: 0.1, minNights: 2,
  rating: "4.9",
  email: "", // add an email to enable "Request to book"
  amenities: ["Wi-Fi", "Free parking", "Full kitchen", "Air conditioning", "Heating", "Washer & dryer", "TV", "Coffee maker", "Outdoor space"],
  rules: ["Check-in after 3:00 PM", "Check out before 11:00 AM", "No smoking", "No parties or events"],
  faq: [
    ["How do I book?", "Pick your dates and guests, then press Request to book."],
    ["Is there parking?", "Yes, free parking is available at the property."],
    ["Are pets allowed?", "Please ask before booking."],
  ],
};

const $ = id => document.getElementById(id);
const P = PROPERTY;
const money = n => "$" + n.toLocaleString("en-US", { maximumFractionDigits: 0 });
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

// Looks
const look = $("look");
function setLook(name) {
  document.documentElement.dataset.look = name;
  look.value = name;
  localStorage.setItem("look", name);
}
look.addEventListener("change", () => setLook(look.value));
setLook(localStorage.getItem("look") || "coral");

// Page content
$("name").textContent = P.name;
$("tagline").textContent = P.tagline;
$("description").textContent = P.description;
$("address").textContent = P.address;
$("nightly").textContent = money(P.price);
$("rating").textContent = "★ " + P.rating;
$("badges").innerHTML = [`${plural(P.guests, "guest")}`, `${plural(P.beds, "bedroom")}`, `${plural(P.baths, "bath")}`]
  .map(t => `<span>${t}</span>`).join("");
$("facts").innerHTML = [
  ["🛏️", plural(P.beds, "bedroom")], ["🛁", plural(P.baths, "bathroom")],
  ["👥", `Sleeps ${P.guests}`], ["🌙", plural(P.minNights, "night") + " minimum"],
].map(([i, t]) => `<li><span>${i}</span>${t}</li>`).join("");
$("amenity-list").innerHTML = P.amenities.map(a => `<li>✓ ${a}</li>`).join("");
$("rules-list").innerHTML = P.rules.map(r => `<li>${r}</li>`).join("");
$("faq-list").innerHTML = P.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("");
$("map").src = "https://maps.google.com/maps?q=" + encodeURIComponent(P.address) + "&output=embed";
$("dir").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(P.address);
$("guests").innerHTML = Array.from({ length: P.guests }, (_, i) =>
  `<option value="${i + 1}"${i === 1 ? " selected" : ""}>${plural(i + 1, "guest")}</option>`).join("");
$("top-btn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Booking
const inEl = $("in"), outEl = $("out"), msg = $("msg"), totals = $("totals");
const iso = d => d.toISOString().slice(0, 10);
const today = new Date(); today.setHours(0, 0, 0, 0);
inEl.min = iso(today);

function nights() {
  if (!inEl.value || !outEl.value) return 0;
  return Math.round((new Date(outEl.value) - new Date(inEl.value)) / 864e5);
}

function update() {
  if (inEl.value) {
    const next = new Date(inEl.value); next.setDate(next.getDate() + 1);
    outEl.min = iso(next);
    if (outEl.value && outEl.value <= inEl.value) outEl.value = "";
  }
  const n = nights();
  totals.hidden = n <= 0;
  if (n <= 0) { msg.textContent = "Select your dates to see the total."; return; }
  if (n < P.minNights) {
    totals.hidden = true;
    msg.textContent = `Minimum stay is ${plural(P.minNights, "night")}.`;
    return;
  }
  const sub = n * P.price, svc = Math.round(sub * P.serviceRate);
  totals.innerHTML = `
    <div><dt>${money(P.price)} × ${plural(n, "night")}</dt><dd>${money(sub)}</dd></div>
    <div><dt>Cleaning fee</dt><dd>${money(P.cleaningFee)}</dd></div>
    <div><dt>Service fee</dt><dd>${money(svc)}</dd></div>
    <div class="total"><dt>Total</dt><dd>${money(sub + P.cleaningFee + svc)}</dd></div>`;
  msg.textContent = "You won't be charged yet.";
}
inEl.addEventListener("change", update);
outEl.addEventListener("change", update);

$("booking").addEventListener("submit", e => {
  e.preventDefault();
  const n = nights();
  if (n < P.minNights) { update(); return; }
  if (!P.email) { msg.textContent = "Booking requests aren't open yet. Please check back soon!"; return; }
  const body = `Hi! I'd like to book ${P.name}.\nCheck in: ${inEl.value}\nCheck out: ${outEl.value}\nGuests: ${$("guests").value}`;
  location.href = `mailto:${P.email}?subject=${encodeURIComponent("Booking request: " + P.name)}&body=${encodeURIComponent(body)}`;
});
