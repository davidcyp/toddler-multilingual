// Data: Dutch (NL) + Russian (RU) labels and local image paths

const ITEMS = [
  { key: "auto", nl: "auto", ru: "машина", fr: "voiture", img: "assets/auto.png" },
  { key: "vliegtuig", nl: "vliegtuig", ru: "самолёт", fr: "avion", img: "assets/vliegtuig.png" },
  { key: "appel", nl: "appel", ru: "яблоко", fr: "pomme", img: "assets/appel.png" },
  { key: "peer", nl: "peer", ru: "груша", fr: "poire", img: "assets/peer.png" },
  { key: "banaan", nl: "banaan", ru: "банан", fr: "banane", img: "assets/banaan.png" },
  { key: "speeltuin", nl: "speeltuin", ru: "детская площадка", fr: "plaine de jeux", img: "assets/speeltuin.png" },
  { key: "schuif-af", nl: "schuif-af", ru: "горка", fr: "toboggan", img: "assets/schuif-af.png" },
  { key: "jas", nl: "jas", ru: "куртка", fr: "manteau", img: "assets/jas.png" },
  { key: "schoenen", nl: "schoenen", ru: "ботинки", fr: "chaussures", img: "assets/schoenen.png" },
  { key: "voetjes", nl: "voetjes", ru: "ножки", fr: "petits pieds", img: "assets/voetjes.png" },
  { key: "handjes", nl: "handjes", ru: "ручки", fr: "petites mains", img: "assets/handjes.png" },
  { key: "hond", nl: "hond", ru: "собака", fr: "chien", img: "assets/hond.png" },
  { key: "kat", nl: "kat", ru: "кошка", fr: "chat", img: "assets/kat.png" },
  { key: "aapje", nl: "aapje", ru: "обезьянка", fr: "petit singe", img: "assets/aapje.png" },
  { key: "schaap", nl: "schaapje", ru: "овечка", fr: "mouton", img: "assets/schaap.png" },
{ key: "bal", nl: "bal", ru: "мяч", fr: "ballon", img: "assets/bal.png" },
{ key: "beer", nl: "beer", ru: "мишка", fr: "ours en peluche", img: "assets/beer.png" },
{ key: "pop", nl: "pop", ru: "кукла", fr: "poupée", img: "assets/pop.png" },
{ key: "trein", nl: "trein", ru: "поезд", fr: "train", img: "assets/trein.png" },
{ key: "fiets", nl: "fiets", ru: "велосипед", fr: "vélo", img: "assets/fiets.png" },
{ key: "bus", nl: "bus", ru: "автобус", fr: "bus", img: "assets/bus.png" },
{ key: "bed", nl: "bed", ru: "кровать", fr: "lit", img: "assets/bed.png" },
{ key: "stoel", nl: "stoel", ru: "стул", fr: "chaise", img: "assets/stoel.png" },
{ key: "tafel", nl: "tafel", ru: "стол", fr: "table", img: "assets/tafel.png" },
{ key: "boek", nl: "boek", ru: "книга", fr: "livre", img: "assets/boek.png" },
{ key: "zon", nl: "zon", ru: "солнце", fr: "soleil", img: "assets/zon.png" },
{ key: "maan", nl: "maan", ru: "луна", fr: "lune", img: "assets/maan.png" },
{ key: "ster", nl: "ster", ru: "звезда", fr: "étoile", img: "assets/ster.png" },
{ key: "regen", nl: "regen", ru: "дождь", fr: "pluie", img: "assets/regen.png" },
{ key: "boom", nl: "boom", ru: "дерево", fr: "arbre", img: "assets/boom.png" },
{ key: "bloem", nl: "bloem", ru: "цветок", fr: "fleur", img: "assets/bloem.png" },
{ key: "vis", nl: "vis", ru: "рыба", fr: "poisson", img: "assets/vis.png" },
{ key: "vogel", nl: "vogel", ru: "птица", fr: "oiseau", img: "assets/vogel.png" },
{ key: "konijn", nl: "konijn", ru: "кролик", fr: "lapin", img: "assets/konijn.png" },
{ key: "koe", nl: "koe", ru: "корова", fr: "vache", img: "assets/koe.png" }

];


// State
let index = 0;
let voices = [];
let nlVoice = null;
let ruVoice = null;
let frVoice = null;

// Elements
const itemImg = document.getElementById("itemImg");
const labelNl = document.getElementById("labelNl");
const labelRu = document.getElementById("labelRu");
const labelFr = document.getElementById("labelFr");
const voiceStatus = document.getElementById("voiceStatus");
const nlVoiceSelect = document.getElementById("nlVoiceSelect");
const ruVoiceSelect = document.getElementById("ruVoiceSelect");
const frVoiceSelect = document.getElementById("frVoiceSelect");

function render() {
  const item = ITEMS[index];
  itemImg.src = item.img;
  itemImg.alt = item.nl;
  labelNl.textContent = `NL: ${item.nl}`;
  labelRu.textContent = `RU: ${item.ru}`;
  labelFr.textContent = `FR: ${item.fr}`;
  window.location.hash = item.key;
}

function speak(text, voice) {
  if (!("speechSynthesis" in window)) {
    alert("Je browser ondersteunt spraak (SpeechSynthesis) niet. Probeer Chrome, Edge of Safari.");
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  if (voice) utter.voice = voice;
  // Reasonable toddler-friendly rate/pitch
  utter.rate = 0.9;
  utter.pitch = 1.0;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

function populateVoiceSelects() {
  voices = speechSynthesis.getVoices();
  // Empty and repopulate
  [nlVoiceSelect, ruVoiceSelect, frVoiceSelect].forEach(sel => { sel.innerHTML = ""; });

  // Populate with all voices but mark language
  voices.forEach((v, i) => {
    const optNL = document.createElement("option");
    optNL.value = i;
    optNL.textContent = `${v.name} – ${v.lang}`;
    nlVoiceSelect.appendChild(optNL);

    const optFR = document.createElement("option");
    optFR.value = i;
    optFR.textContent = `${v.name} – ${v.lang}`;
    frVoiceSelect.appendChild(optFR);

    const optRU = document.createElement("option");
    optRU.value = i;
    optRU.textContent = `${v.name} – ${v.lang}`;
    ruVoiceSelect.appendChild(optRU);
  });

  // Try to auto-select Dutch and Russian voices
  
  //nlVoice = voices.find(v => /^nl(-|_)?/i.test(v.lang)) || voices.find(v => v.lang.toLowerCase().includes("nl"));

// Eerst proberen: Belgische NL-stem (nl-BE), liefst een mannenstem
nlVoice = voices.find(v => v.lang.toLowerCase().startsWith("nl-be") && /male/i.test(v.name));

// Als dat niet lukt, fallback naar eender welke NL-stem
if (!nlVoice) {
  nlVoice = voices.find(v => v.lang.toLowerCase().startsWith("nl")) 
           || voices.find(v => v.lang.toLowerCase().includes("nl"));
}


  ruVoice = voices.find(v => /^ru(-|_)?/i.test(v.lang)) || voices.find(v => v.lang.toLowerCase().includes("ru"));
  frVoice = voices.find(v => /^fr(-|_)?/i.test(v.lang)) || voices.find(v => v.lang.toLowerCase().includes("fr"));

  if (nlVoice) nlVoiceSelect.value = voices.indexOf(nlVoice);
  if (ruVoice) ruVoiceSelect.value = voices.indexOf(ruVoice);
  if (frVoice) frVoiceSelect.value = voices.indexOf(frVoice);

  voiceStatus.textContent = (nlVoice && ruVoice && frVoice)
    ? `Stemmen geladen: NL = ${nlVoice.name}, RU = ${ruVoice.name}, FR = ${frVoice.name}`
    : `Kies NL-, RU- en FR-stemmen hieronder.`;
}

function onHash() {
  const key = window.location.hash.slice(1);
  const idx = ITEMS.findIndex(it => it.key === key);
  if (idx >= 0) { index = idx; render(); }
}

// Buttons
document.getElementById("prevBtn").addEventListener("click", () => {
  index = (index - 1 + ITEMS.length) % ITEMS.length;
  render();
});
document.getElementById("nextBtn").addEventListener("click", () => {
  index = (index + 1) % ITEMS.length;
  render();
});
document.getElementById("mamaBtn").addEventListener("click", () => {
  const item = ITEMS[index];
  speak(item.ru, ruVoice);
});
document.getElementById("papaBtn").addEventListener("click", () => {
  const item = ITEMS[index];
  speak(item.nl, nlVoice);
});

document.getElementById("schoolBtn").addEventListener("click", () => {
  const item = ITEMS[index];
  speak(item.fr, frVoice);
});

nlVoiceSelect.addEventListener("change", (e) => {
  nlVoice = voices[parseInt(e.target.value, 10)];
});
ruVoiceSelect.addEventListener("change", (e) => {
  ruVoice = voices[parseInt(e.target.value, 10)];
});
frVoiceSelect.addEventListener("change", (e) => {
  frVoice = voices[parseInt(e.target.value, 10)];
});
document.getElementById("testVoicesBtn").addEventListener("click", () => {
  speak("Hallo! Dit is Nederlands.", nlVoice);
  setTimeout(() => speak("Привет! Это русский.", ruVoice), 800);
  setTimeout(() => speak("Bonjour ! Ceci est le français.", frVoice), 1600);
});

// Voice loading can be asynchronous in some browsers
if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = populateVoiceSelects;
  populateVoiceSelects();
} else {
  voiceStatus.textContent = "Geen SpeechSynthesis beschikbaar in deze browser.";
}

window.addEventListener("hashchange", onHash);

// Init
render();
onHash();
