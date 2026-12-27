// Funfacts fuer den Ladebildschirm.
// Die Zahlen schickt der Server live mit (sv_loading.lua im PvP-Addon), gleiche Reihenfolge wie hier.
// k Kills, d Tode, h Headshots, s Schaden, j Besuche, m Minuten. Startwerte vom 27.12.2026.
var LEUTE = [
  { name: "Kanyeglazer267", k: 182, d: 133, h: 87, s: 49360, j: 17, m: 189 },
  { name: "ECHO", k: 270, d: 324, h: 104, s: 87255, j: 15, m: 335 },
  { name: "Lapago", k: 138, d: 170, h: 28, s: 38421, j: 10, m: 324 },
  { name: "[Pika]", k: 169, d: 116, h: 56, s: 48094, j: 7, m: 143 },
  { name: "cabrio", k: 22, d: 42, h: 8, s: 6085, j: 6, m: 54 },
  { name: "Lionchino", k: 105, d: 139, h: 27, s: 36532, j: 5, m: 173 },
  { name: "F", k: 263, d: 337, h: 82, s: 73663, j: 25, m: 685 }
];
function leseZahlen(text) {
  var teile = String(text || "").split("-");
  if (teile.length !== LEUTE.length) return;
  for (var i = 0; i < teile.length; i++) {
    var z = teile[i].split("."), w = [];
    for (var n = 0; n < 6; n++) w.push(parseInt(z[n], 36));
    if (z.length !== 6 || w.some(isNaN)) continue;
    var p = LEUTE[i]; p.k = w[0]; p.d = w[1]; p.h = w[2]; p.s = w[3]; p.j = w[4]; p.m = w[5];
  }
}
function zahl(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, "."); }
function mal(n) { return n === 1 ? "einmal" : zahl(n) + "-mal"; }
function platz(p, wert) { var r = 1; for (var i = 0; i < LEUTE.length; i++) if (wert(LEUTE[i]) > wert(p)) r++; return r; }
function kd(p) { return p.k / Math.max(1, p.d); }

// Ueber eine bestimmte Person. wenn: nur zeigen, solange es stimmt.
var K = LEUTE[0], E = LEUTE[1], L = LEUTE[2], P = LEUTE[3], C = LEUTE[4], O = LEUTE[5], F = LEUTE[6];
var PERSOENLICH = [
  { t: "Kanyeglazer267 ein echter Kanye-Fanboy ist?", p: "Die 266 Kanyeglazer vor ihm haben aufgegeben." },
  { t: "Kanyeglazer267 beim Beitreten 60 Sekunden länger warten muss?", p: "Ja, nur er. Nein, das ist kein Bug." },
  { t: function () { return "Kanyeglazer267 schon " + mal(K.j) + " beigetreten ist und im Schnitt " + Math.round(K.m / K.j) + " Minuten durchgehalten hat?"; }, p: "Ein Kanye-Album dauert länger.", wenn: function () { return K.m / K.j < 35; } },
  { t: function () { return "Kanyeglazer267 " + zahl(K.h) + " Headshots hat?"; }, p: "Laut ihm waren alle Absicht." },
  { t: "Kanyeglazer267 beim Spielen Kanye hört?", p: "Deshalb hört er deine Schritte nicht." },
  { t: function () { return "ECHO schon " + mal(E.d) + " gestorben ist?"; }, p: "Gestorben ist. Gestorben ist. Gestorben ist." },
  { t: function () { return "ECHO mit " + zahl(E.s) + " Schaden ganz vorne liegt?"; }, p: "Manchmal trifft er sogar die Gegner.", wenn: function () { return platz(E, function (x) { return x.s; }) === 1; } },
  { t: "ECHO sich im Proximity-Chat selbst antwortet?", p: "Und trotzdem verliert er die Diskussion." },
  { t: "ECHO von allen die meisten Kills hat?", p: "Und fast die meisten Tode. Hauptsache viel.", wenn: function () { return platz(E, function (x) { return x.k; }) === 1 && platz(E, function (x) { return x.d; }) === 2; } },
  { t: "ECHO jede Ausrede zweimal benutzt?", p: "Es war der Lag. Es war der Lag." },
  { t: function () { return "Lapago " + zahl(L.k) + " Kills und " + zahl(L.d) + " Tode hat?"; }, p: "Er nennt das Teamplay.", wenn: function () { return L.d > L.k; } },
  { t: function () { return "Lapago " + (L.h < 50 ? "nur " : "") + zahl(L.h) + " Headshots hat?"; }, p: "Er zielt aus Respekt auf die Füße." },
  { t: "Lapago oft als Letzter auf dem Server ist?", p: "Er findet den Ausgang nicht." },
  { t: "Lapago seinen Schild auch unter der Dusche trägt?", p: "Von hinten wird er trotzdem nass." },
  { t: "Lapago die Flagge nur erobert, weil er sich verlaufen hat?", p: "Zählt trotzdem." },
  { t: "[Pika] die beste K/D der Gruppe hat?", p: "Bitte nicht weitersagen, er wird sonst unerträglich.", wenn: function () { return platz(P, kd) === 1; } },
  { t: "[Pika] eckige Klammern um den Namen braucht?", p: "Sonst haut er ab." },
  { t: function () { return "[Pika] " + zahl(P.s) + " Schaden gemacht hat?"; }, p: "Davon genau 0 mit Donnerblitz." },
  { t: "[Pika] nicht spawnt, sondern aus einem Ball geworfen wird?", p: "Deshalb weiß er nie, wo er ist." },
  { t: "[Pika] eine AWM mitnimmt und dann mit dem Spaten losrennt?", p: "Es war sehr effektiv." },
  { t: "cabrio ohne Dach spielt?", p: "Deshalb kassiert er so viele Headshots." },
  { t: function () { return "cabrio " + zahl(C.k) + " Kills und " + zahl(C.d) + " Tode hat?"; }, p: "Bei Regen wird es noch schlimmer.", wenn: function () { return C.d > C.k; } },
  { t: function () { return "cabrio genau " + zahl(C.h) + " Headshots hat?"; }, p: "Er kann dir zu jedem die Uhrzeit sagen." },
  { t: "cabrio nur bei gutem Wetter online kommt?", p: function () { return "Bisher war das " + mal(C.j) + "."; } },
  { t: "cabrio vor jeder Ecke blinkt?", p: "Danke, sehr aufmerksam." },
  { t: "Lionchino halb Löwe und halb Cappuccino ist?", p: "Wach wird er trotzdem nicht." },
  { t: function () { return "Katzen neun Leben haben und Lionchino schon " + zahl(O.d) + " verbraucht hat?"; }, p: "Der Tierschutz ist informiert." },
  { t: "Lionchino vor jeder Ecke kurz brüllt?", p: function () { return "Das erklärt die " + zahl(O.d) + " Tode."; } },
  { t: "Lionchino nur in Chinos kämpft?", p: "Mehr Taschen, mehr Magazine." },
  { t: "Lionchino der König der Tiere ist?", p: function () { return "Hier ist er auf Platz " + platz(O, function (x) { return x.k; }) + "."; }, wenn: function () { return platz(O, function (x) { return x.k; }) > 1; } },
  { t: function () { return "F der Server gehört und er trotzdem " + mal(F.d) + " gestorben ist?"; }, p: "Drückt F." },
  { t: "F ein eigenes F4-Menü mit Godmode hat?", p: "Und trotzdem die meisten Tode von allen.", wenn: function () { return platz(F, function (x) { return x.d; }) === 1; } },
  { t: function () { return "F schon über " + Math.floor(F.m / 60) + " Stunden auf dem Server war?"; }, p: "Draußen war auch schönes Wetter." },
  { t: "F bei der Namenswahl nach einem Buchstaben fertig war?", p: "Mehr Mühe gab es nicht." },
  { t: "F immer dann neu startet, wenn er verliert?", p: "Zufall. Ganz bestimmt." },
  { t: "Arne den Tanga klatschen lässt?", p: "Man hört es bis Area 14." }
];

// Ueber irgendwen: Die Person wird jedes Mal neu ausgelost.
var ZUFALL = [
  { t: function (x) { return x.name + " schon " + mal(x.d) + " gestorben ist?"; }, p: "Und jedes Mal war es der Lag." },
  { t: function (x) { return x.name + " bisher " + zahl(x.k) + " Kills geholt hat?"; }, p: "Mindestens drei davon mit offenen Augen." },
  { t: function (x) { return x.name + " im Schnitt " + (Math.round(x.d / Math.max(1, x.m) * 600) / 10).toLocaleString("de-DE") + "-mal pro Stunde stirbt?"; }, p: "Der Rekord ist in Gefahr.", wenn: function (x) { return x.m >= 60; } },
  { t: function (x) { return x.name + " " + mal(x.j) + " beigetreten ist?"; }, p: "Und immer wieder überrascht, was hier los ist." },
  { t: function (x) { return "nur " + Math.round(x.h / Math.max(1, x.k) * 100) + " % der Kills von " + x.name + " Headshots sind?"; }, p: "Der Rest war Notwehr.", wenn: function (x) { return x.k >= 20 && x.h / x.k < 0.5; } },
  { t: function (x) { return x.name + " heimlich den Tanga klatschen lässt?"; }, p: "Deshalb heißt der Server so." },
  { t: function (x) { return x.name + " Rauchgranaten nur wirft, damit keiner das Weglaufen sieht?"; }, p: "Alle haben es gesehen." },
  { t: function (x) { return x.name + " vor jedem Match das Mikro auf laut dreht?"; }, p: "Und dann in die Tüte Chips greift." },
  { t: function (x) { return x.name + " mitten im Kampf nachlädt, obwohl noch 29 Schuss drin sind?"; }, p: "Sicher ist sicher." },
  { t: function (x) { return x.name + " gerade in diesem Moment an deinem Spawn wartet?"; }, p: "Viel Glück." }
];

function wert(v, x) { return typeof v === "function" ? v(x) : v; }
// Liefert alle passenden Fakten, jeder als [Text, Pointe].
function alleFakten() {
  var out = [], i, n;
  for (i = 0; i < PERSOENLICH.length; i++) if (!PERSOENLICH[i].wenn || PERSOENLICH[i].wenn()) out.push([wert(PERSOENLICH[i].t), wert(PERSOENLICH[i].p)]);
  for (n = 0; n < ZUFALL.length; n++) {
    var leute = LEUTE.filter(function (x) { return !ZUFALL[n].wenn || ZUFALL[n].wenn(x); });
    // Zwei verschiedene Leute je Vorlage und Durchgang.
    for (i = 0; i < 2 && leute.length; i++) {
      var x = leute.splice(Math.floor(Math.random() * leute.length), 1)[0];
      out.push([wert(ZUFALL[n].t, x), wert(ZUFALL[n].p, x)]);
    }
  }
  return out;
}
