// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: yellow; icon-glyph: utensils;

// SOL GYM · Fasten — Widget
// Božićni post 28.11.2026 – 6.1.2027 (Serbisch-Orthodox, alter Kalender)
//
// Passt in: Sperrbildschirm (rechteckig + rund + Zeile)
//           und Homescreen (klein + mittel)
// Texte sind absichtlich kurz gehalten, damit nichts abgeschnitten wird.

const APP_URL = "https://donpntlc.github.io/repit/fasten/";

// Kasten hinter dem Sperrbildschirm-Widget.
// false = Text steht frei auf dem Hintergrundbild (wie das Datum).
// true  = iOS zeichnet die getoente Flaeche dahinter (besser auf hellen Bildern).
const KASTEN = false;

const GOLD  = new Color("#c9a24a");
const BONE  = new Color("#f2eee5");
const MUTED = new Color("#a39e92");
const WATER = new Color("#7fa3c2");
const FISH  = new Color("#8fb87e");
const BG    = new Color("#0b0b0c");

const DAYS = [
  ["2026-11-28","fish"],["2026-11-29","fish"],["2026-11-30","water"],
  ["2026-12-01","oil"],["2026-12-02","water"],["2026-12-03","oil"],
  ["2026-12-04","fish","Vavedenje"],
  ["2026-12-05","fish"],["2026-12-06","fish"],["2026-12-07","water"],
  ["2026-12-08","oil"],["2026-12-09","water"],["2026-12-10","oil"],
  ["2026-12-11","water"],["2026-12-12","fish"],
  ["2026-12-13","fish","Andrejevdan"],
  ["2026-12-14","water"],["2026-12-15","oil"],["2026-12-16","water"],
  ["2026-12-17","oil","Varvarin"],["2026-12-18","water"],
  ["2026-12-19","fish","Nikoljdan"],["2026-12-20","fish"],
  ["2026-12-21","water"],["2026-12-22","oil"],["2026-12-23","water"],
  ["2026-12-24","oil"],["2026-12-25","water","Hl. Spyridon"],
  ["2026-12-26","fish"],["2026-12-27","fish"],["2026-12-28","water"],
  ["2026-12-29","oil"],["2026-12-30","water"],
  ["2026-12-31","oil","Silvester"],
  ["2027-01-01","water"],
  ["2027-01-02","oil","ohne Fisch"],["2027-01-03","oil","ohne Fisch"],
  ["2027-01-04","water"],["2027-01-05","oil","Tucindan"],
  ["2027-01-06","water","Badnji dan"]
];

// kurze Texte — passen in die schmale Lock-Screen-Fläche
const STAGE = {
  water: { name:"WASSER", short:"nur pflanzlich",     long:"Pflanzlich, ohne Öl",
           ok:"Pflanzlich",                 col:WATER },
  oil:   { name:"ÖL",     short:"+ Öl und Wein",      long:"Pflanzlich, mit Öl",
           ok:"Pflanzlich · Öl · Wein",     col:GOLD  },
  fish:  { name:"FISCH",  short:"+ Fisch, Öl, Wein",  long:"Pflanzlich und Fisch",
           ok:"Pflanzlich · Fisch · Öl",    col:FISH  },
  free:  { name:"FREI",   short:"kein Fastentag",     long:"Kein Fastentag",
           ok:"Alles erlaubt",              col:MUTED }
};

const WD = ["So","Mo","Di","Mi","Do","Fr","Sa"];

function iso(d){
  return d.getFullYear() + "-" +
    String(d.getMonth()+1).padStart(2,"0") + "-" +
    String(d.getDate()).padStart(2,"0");
}

function heute(){
  const now = new Date();
  const key = iso(now);
  const i = DAYS.findIndex(x => x[0] === key);
  if (i >= 0) {
    return { stage:DAYS[i][1], fest:DAYS[i][2]||null, tag:i+1, rest:40-(i+1), imFasten:true };
  }
  // ausserhalb der Fastenzeit: Mi und Fr bleiben Fastentage
  const wd = now.getDay();
  const fastentag = (wd === 3 || wd === 5);
  const start = new Date(2026,10,28);
  const bis = Math.ceil((start - now) / 86400000);
  return {
    stage: fastentag ? "water" : "free",
    fest: fastentag ? "Mi/Fr" : null,
    tag: 0, rest: 0, imFasten:false,
    vorher: bis > 0 ? bis : 0
  };
}

function datumKurz(){
  const d = new Date();
  return WD[d.getDay()] + " " + d.getDate() + "." + (d.getMonth()+1) + ".";
}

const H = heute();
const S = STAGE[H.stage];
const fam = config.widgetFamily || "accessoryRectangular";

let w = new ListWidget();
w.url = APP_URL;

// ---------- Sperrbildschirm ----------
if (fam === "accessoryRectangular") {
  w.addAccessoryWidgetBackground = KASTEN;
  w.setPadding(0,2,0,2);

  let z1 = w.addText(datumKurz() + (H.imFasten ? "  ·  Tag " + H.tag + "/40" : ""));
  z1.font = Font.semiboldSystemFont(11);
  z1.lineLimit = 1;
  z1.minimumScaleFactor = 0.8;

  w.addSpacer(1);

  let z2 = w.addText(S.name);
  z2.font = Font.boldSystemFont(18);
  z2.lineLimit = 1;
  z2.minimumScaleFactor = 0.7;

  let z3 = w.addText(H.fest ? S.short + "  ★" : S.short);
  z3.font = Font.systemFont(10);
  z3.lineLimit = 1;
  z3.minimumScaleFactor = 0.7;

} else if (fam === "accessoryCircular") {
  w.addAccessoryWidgetBackground = true; // rund ohne Kasten sieht leer aus
  w.setPadding(0,0,0,0);
  let st = w.addStack();
  st.layoutVertically();
  st.addSpacer();
  let a = st.addText(S.name.slice(0,1) === "Ö" ? "ÖL" : S.name.slice(0,4));
  a.font = Font.boldSystemFont(13);
  a.centerAlignText();
  a.lineLimit = 1;
  a.minimumScaleFactor = 0.6;
  if (H.imFasten) {
    let b = st.addText(H.tag + "/40");
    b.font = Font.systemFont(9);
    b.centerAlignText();
    b.lineLimit = 1;
  }
  st.addSpacer();

} else if (fam === "accessoryInline") {
  let t = w.addText("Fasten: " + S.name.toLowerCase() + " · " + S.short);
  t.lineLimit = 1;

// ---------- Homescreen ----------
} else {
  w.backgroundColor = BG;
  w.setPadding(14,14,14,14);

  let kopf = w.addStack();
  kopf.centerAlignContent();
  let m1 = kopf.addText("SOL");
  m1.font = Font.boldSystemFont(11);
  m1.textColor = BONE;
  kopf.addSpacer(5);
  let bal = kopf.addText("—");
  bal.font = Font.boldSystemFont(11);
  bal.textColor = GOLD;
  kopf.addSpacer(5);
  let m2 = kopf.addText("FASTEN");
  m2.font = Font.boldSystemFont(11);
  m2.textColor = GOLD;
  kopf.addSpacer();

  w.addSpacer(8);

  let dt = w.addText(datumKurz());
  dt.font = Font.systemFont(11);
  dt.textColor = MUTED;
  dt.lineLimit = 1;

  w.addSpacer(3);

  let nm = w.addText(S.name);
  nm.font = Font.boldSystemFont(fam === "small" ? 24 : 30);
  nm.textColor = S.col;
  nm.lineLimit = 1;
  nm.minimumScaleFactor = 0.6;

  w.addSpacer(5);

  let ok = w.addText(S.ok);
  ok.font = Font.systemFont(fam === "small" ? 11 : 13);
  ok.textColor = BONE;
  ok.lineLimit = 2;
  ok.minimumScaleFactor = 0.8;

  if (fam !== "small") {
    w.addSpacer(4);
    let lg = w.addText(S.long);
    lg.font = Font.systemFont(12);
    lg.textColor = MUTED;
    lg.lineLimit = 1;
  }

  w.addSpacer();

  let fuss = w.addText(
    H.imFasten
      ? "Tag " + H.tag + " von 40" + (H.fest ? "  ★ " + H.fest : "")
      : (H.vorher > 0 ? "Noch " + H.vorher + " Tage" : "Mi und Fr bleiben Fastentage")
  );
  fuss.font = Font.systemFont(10);
  fuss.textColor = MUTED;
  fuss.lineLimit = 1;
  fuss.minimumScaleFactor = 0.8;
}

// jede Stunde neu rechnen, damit der Tageswechsel sicher ankommt
let next = new Date();
next.setMinutes(0,0,0);
next.setHours(next.getHours()+1);
w.refreshAfterDate = next;

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  w.presentMedium();
}
Script.complete();
