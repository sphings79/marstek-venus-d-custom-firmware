"use strict";

// Everything happens in the browser: no file leaves the computer. The only request the page makes is an
// anonymous counting pixel on sphings-dev.de for visits and created files.

const COUNTER = "https://sphings-dev.de/counter/github/venus-d-firmware/";

const TEXT = {
  de: {
    title: "Custom-Firmware erzeugen",
    intro: "Diese Seite erzeugt aus den Original-Firmwaredateien deines Venus D (VNSD) die Custom-Firmware: BMS 703, Control 903, Micro 803. Alles passiert in deinem Browser, deine Dateien werden nirgendwohin übertragen.",
    noticeTitle: "Bitte vorher lesen",
    notices: [
      "Kein Bezug zu Marstek. Das ist ein privates Projekt, vom Hersteller weder unterstützt noch freigegeben.",
      "Nutzung ausschließlich auf eigene Gefahr. Ich übernehme keine Haftung für Schäden an Gerät, Akkus, Haus oder anderem, für Folgeschäden oder für entgangenen Ertrag, soweit das gesetzlich zulässig ist.",
      "Die Garantie und Gewährleistung des Herstellers kann durch das Flashen erlöschen.",
      "Alle Cloud-Funktionen sind entfernt: keine Marstek-Cloud, kein MQTT, keine Updates von Marstek.",
      "Ein falscher oder abgebrochener Flash kann das Gerät unbrauchbar machen.",
      "Nur für den Venus D (VNSD). Niemals auf einen Venus A, C oder E flashen.",
      "Alle drei Teile müssen installiert werden, in der Reihenfolge BMS, Control, Micro. Alle Akkupacks brauchen dieselbe BMS-Version."
    ],
    fireTitle: "⚠ Brandgefahr bei viel PV-Leistung",
    fireText: "Die Custom-Firmware begrenzt die PV-Leistung ab Werk auf 2800 W (Modbus-Register 48008). Höher stellen ist auf eigene Gefahr: Mit Überschusseinspeisung und vollen 4000 W PV sind Ströme von rund 75 A möglich. Das ist ungetestet. Es ist nicht bekannt, ob die Hardware dafür ausgelegt ist. Es können Schäden entstehen, und es besteht potenziell Brandgefahr.",
    confirmLabel: "Zum Fortfahren diesen Satz eintippen:",
    phrase: "Ich verstehe das Risiko",
    waiting: "Der Satz fehlt noch oder stimmt nicht.",
    confirmed: "Bestätigt.",
    filesTitle: "Original-Dateien auswählen",
    filesText: "Du brauchst die drei Originaldateien BMS 118, Control 149 und Micro 116 für VNSD-0. Der Dateiname ist egal, jede Datei wird an ihrer SHA-256-Prüfsumme erkannt.",
    drop: "Dateien hierher ziehen oder auswählen",
    thPart: "Teil", thNeeds: "Original", thResult: "Ergebnis",
    pending: "noch nicht ausgewählt",
    download: "Herunterladen",
    done: (file, part, version) => `${file}: erkannt und ${part} ${version} erzeugt.`,
    unknown: file => `${file}: keine der erwarteten Originaldateien. Es wurde nichts erzeugt.`,
    already: (file, part, version) => `${file}: ist bereits ${part} ${version}. Bitte die Originaldatei wählen.`,
    failed: file => `${file}: Prüfsumme des Ergebnisses stimmt nicht, nicht verwenden.`,
    nocrypto: "Dieser Browser kann keine Prüfsummen berechnen. Bitte einen aktuellen Browser verwenden.",
    verifyTitle: "Download prüfen",
    verifyText: "Empfohlen vor dem Flashen: Die SHA-256-Summe jeder heruntergeladenen Datei muss exakt mit der hier genannten übereinstimmen. Stimmt auch nur ein Zeichen nicht, nicht flashen. Unter Windows die Eingabeaufforderung benutzen, am Mac das Terminal.",
    flashTitle: "Flashen",
    flash: [
      "Alle drei Dateien herunterladen, bevor du anfängst.",
      "Per Bluetooth flashen, zum Beispiel mit Marstek BLE Control in Chrome, Edge oder Bluefy.",
      "Zuerst BMS 703. Solange die Packs verschiedene Versionen haben, können Laden und Entladen blockiert sein.",
      "Dann Control 903.",
      "Zuletzt Micro 803."
    ],
    back: "Zurück zum Original: die Originaldateien auf demselben Weg und in derselben Reihenfolge flashen. Eine erloschene Garantie kommt damit nicht zurück.",
    privacy: "Gezählt werden anonym die Seitenaufrufe und wie oft welche Firmwareversion erzeugt wurde, ohne Cookies, auf meinem eigenen Server sphings-dev.de. Dabei verarbeitet der Server wie jeder Webserver deine IP-Adresse und Browserkennung; der Zähler speichert keine IP-Adressen. Deine Dateien werden nicht übertragen.",
    trademark: "„Marstek“ und „Venus“ sind Marken ihres Inhabers und dienen nur zur Beschreibung der Hardware."
  },
  en: {
    title: "Build the custom firmware",
    intro: "This page turns the original firmware files of your Venus D (VNSD) into the custom firmware: BMS 703, Control 903, Micro 803. Everything happens in your browser, your files are not sent anywhere.",
    noticeTitle: "Read this first",
    notices: [
      "Not affiliated with Marstek. This is a private project, neither supported nor approved by the manufacturer.",
      "Use entirely at your own risk. I accept no liability for damage to the device, the batteries, your home or anything else, for consequential damage or for lost yield, as far as the law allows.",
      "Flashing can void the manufacturer's warranty.",
      "All cloud functions are removed: no Marstek cloud, no MQTT, no updates from Marstek.",
      "A wrong or interrupted flash can brick the device.",
      "For the Venus D (VNSD) only. Never flash it on a Venus A, C or E.",
      "All three parts must be installed, in the order BMS, Control, Micro. All battery packs need the same BMS version."
    ],
    fireTitle: "⚠ Fire hazard with a lot of PV power",
    fireText: "The custom firmware limits the PV power to 2800 W by default (Modbus register 48008). Raising it is at your own risk: with surplus feed-in and the full 4000 W of PV, currents of about 75 A are possible. This is untested. It is not known whether the hardware is designed for it. Damage can occur, and there is a potential fire hazard.",
    confirmLabel: "Type this sentence to continue:",
    phrase: "I understand the risk",
    waiting: "The sentence is missing or does not match.",
    confirmed: "Confirmed.",
    filesTitle: "Choose the original files",
    filesText: "You need the three original files BMS 118, Control 149 and Micro 116 for VNSD-0. The file name does not matter, each file is recognised by its SHA-256 checksum.",
    drop: "Drop the files here or choose them",
    thPart: "Part", thNeeds: "Original", thResult: "Result",
    pending: "not selected yet",
    download: "Download",
    done: (file, part, version) => `${file}: recognised, ${part} ${version} created.`,
    unknown: file => `${file}: not one of the expected original files. Nothing was created.`,
    already: (file, part, version) => `${file}: is already ${part} ${version}. Please choose the original file.`,
    failed: file => `${file}: the checksum of the result does not match, do not use it.`,
    nocrypto: "This browser cannot calculate checksums. Please use a current browser.",
    verifyTitle: "Check the download",
    verifyText: "Recommended before flashing: the SHA-256 checksum of each downloaded file must match the one shown here exactly. If even one character differs, do not flash it. Use the Command Prompt on Windows and the Terminal on a Mac.",
    flashTitle: "Flashing",
    flash: [
      "Download all three files before you start.",
      "Flash over Bluetooth, for example with Marstek BLE Control in Chrome, Edge or Bluefy.",
      "BMS 703 first. While the packs have different versions, charging and discharging can be blocked.",
      "Then Control 903.",
      "Micro 803 last."
    ],
    back: "Back to the original: flash the original files the same way and in the same order. A voided warranty does not come back.",
    privacy: "Page visits and the number of created firmware files per version are counted anonymously, without cookies, on my own server sphings-dev.de. Like any web server it processes your IP address and browser identification; the counter does not store IP addresses. Your files are not transmitted.",
    trademark: "\"Marstek\" and \"Venus\" are trademarks of their owner and are used only to describe the hardware."
  }
};

const $ = id => document.getElementById(id);
const built = new Map();          // component -> object URL
let messages = [];                // [kind, key, ...args], kept so they can be re-translated
let lang = (navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en";
const counted = new Set();        // each name is counted once per page load

// A plain image request, no script from the counting server.
function count(name) {
  if (counted.has(name) || /^(localhost|127\.0\.0\.1|\[::1\])?$/.test(location.hostname)) return;
  counted.add(name);
  new Image().src = `${COUNTER}${name}.gif`;
}

function element(tag, text) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
}

function confirmed() {
  const typed = $("confirm").value.trim().replace(/\s+/g, " ").toLowerCase();
  return typed === TEXT[lang].phrase.toLowerCase();
}

function render() {
  const t = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n]; });
  document.querySelectorAll("[data-set-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.setLang === lang)));
  $("notices").replaceChildren(...t.notices.map(n => element("li", n)));
  $("flash").replaceChildren(...t.flash.map(n => element("li", n)));
  $("phrase").textContent = t.phrase;
  renderState();
  renderMessages();
  renderParts();
}

// The same for both languages: expected checksums and the commands to compute them.
function renderVerify() {
  $("sums").replaceChildren(...PATCHES.flatMap(p => [element("dt", `${p.component} ${p.version}: ${p.outputName}`), element("dd", p.sha256)]));
  $("cmdWindows").textContent = ["cd %USERPROFILE%\\Downloads",
    ...PATCHES.map(p => `certutil -hashfile ${p.outputName} SHA256`)].join("\n");
  $("cmdMac").textContent = ["cd ~/Downloads", `shasum -a 256 ${PATCHES.map(p => p.outputName).join(" ")}`].join("\n");
}

function renderState() {
  const ok = confirmed();
  $("patch").hidden = !ok;
  $("confirmState").textContent = ok ? TEXT[lang].confirmed : ($("confirm").value ? TEXT[lang].waiting : "");
}

function renderMessages() {
  $("messages").replaceChildren(...messages.map(([kind, key, ...args]) => {
    const value = TEXT[lang][key];
    const li = element("li", typeof value === "function" ? value(...args) : value);
    li.className = kind;
    return li;
  }));
}

function renderParts() {
  const t = TEXT[lang];
  $("parts").replaceChildren(...PATCHES.map(p => {
    const row = element("tr");
    row.append(element("td", `${p.component} ${p.version}`), element("td", `${p.component} ${p.stockVersion}`));
    const cell = element("td");
    if (built.has(p.component)) {
      const link = element("a", t.download);
      link.className = "button";
      link.href = built.get(p.component);
      link.download = p.outputName;
      cell.append(link);
    } else {
      cell.textContent = t.pending;
      cell.className = "muted";
    }
    row.append(cell);
    return row;
  }));
}

async function sha256(bytes) {
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

function applyRuns(source, runs) {
  const out = new Uint8Array(source);
  for (const [offset, hex] of runs) {
    for (let i = 0; i < hex.length; i += 2) out[offset + i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return out;
}

async function handleFile(file) {
  if (!window.crypto || !crypto.subtle) return ["error", "nocrypto"];
  if (!PATCHES.some(p => p.size === file.size)) return ["error", "unknown", file.name];
  const source = new Uint8Array(await file.arrayBuffer());
  const hash = await sha256(source);
  const patch = PATCHES.find(p => p.stockSha256 === hash);
  if (!patch) {
    const done = PATCHES.find(p => p.sha256 === hash);
    return done ? ["error", "already", file.name, done.component, done.version] : ["error", "unknown", file.name];
  }
  const result = applyRuns(source, patch.runs);
  if (await sha256(result) !== patch.sha256) return ["error", "failed", file.name];
  if (built.has(patch.component)) URL.revokeObjectURL(built.get(patch.component));
  built.set(patch.component, URL.createObjectURL(new Blob([result], { type: "application/octet-stream" })));
  count(`created-${patch.component.toLowerCase()}-${patch.version}`);
  return ["ok", "done", file.name, patch.component, patch.version];
}

async function handleFiles(files) {
  if (!confirmed()) return;
  messages = [];
  for (const file of files) messages.push(await handleFile(file));
  renderMessages();
  renderParts();
}

document.querySelectorAll("[data-set-lang]").forEach(button => button.addEventListener("click", () => {
  lang = button.dataset.setLang;
  $("confirm").value = "";      // confirm again in the chosen language
  render();
}));
$("confirm").addEventListener("input", renderState);
$("files").addEventListener("change", event => { handleFiles([...event.target.files]); });
for (const type of ["dragover", "dragleave", "drop"]) {
  $("drop").addEventListener(type, event => {
    event.preventDefault();
    $("drop").classList.toggle("over", type === "dragover");
    if (type === "drop") handleFiles([...event.dataTransfer.files]);
  });
}
// a file dropped next to the box must not replace the page
for (const type of ["dragover", "drop"]) window.addEventListener(type, event => event.preventDefault());
renderVerify();
render();
count("page");
