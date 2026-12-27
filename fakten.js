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
  { t: "Arne den Tanga klatschen lässt?", p: "Man hört es bis Area 14." },
  { t: "Arnes Tanga unter das Kriegswaffengesetz fällt?", p: "Der letzte Klatscher hatte zwei Verletzte." },
  { t: "Arne den Tanga einmal zu fest geklatscht hat?", p: "Der Tanga hinterlässt zwei Kinder." },

  { t: "die 266 Kanyeglazer vor ihm nie gefunden wurden?", p: "Kanyeglazer267 möchte sich dazu nicht äußern." },
  { t: "Kanyeglazer267 beim Beitreten 60 Sekunden länger warten muss?", p: "Das ist kein Bug. Das ist Mobbing." },
  { t: function () { return "Kanyeglazer267 im Schnitt " + Math.round(K.m / K.j) + " Minuten durchhält?"; }, p: "Sagt er zumindest.", wenn: function () { return K.m / K.j < 35; } },
  { t: function () { return "Kanyeglazer267 " + zahl(K.h) + " Headshots hat?"; }, p: "Gezielt hat er jedes Mal auf den Fuß." },

  { t: function () { return "ECHO schon " + mal(E.d) + " gestorben ist?"; }, p: "Der Bestatter duzt ihn inzwischen." },
  { t: "ECHO beim Bestatter eine Stempelkarte hat?", p: "Die zehnte Beerdigung geht aufs Haus." },
  { t: function () { return "ECHO mit " + zahl(E.s) + " Schaden ganz vorne liegt?"; }, p: "Den größten hat er selbst.", wenn: function () { return platz(E, function (x) { return x.s; }) === 1; } },
  { t: "ECHO von allen die meisten Kills hat?", p: "Seine Therapeutin zählt mit.", wenn: function () { return platz(E, function (x) { return x.k; }) === 1; } },

  { t: function () { return "Lapago " + zahl(L.k) + " Kills und " + zahl(L.d) + " Tode hat?"; }, p: "Für die Gegner ist er ein Heilpaket.", wenn: function () { return L.d > L.k; } },
  { t: function () { return "Lapago " + (L.h < 50 ? "nur " : "") + zahl(L.h) + " Headshots hat?"; }, p: "Der Rest verblutet langsam. Das mag er lieber." },
  { t: "Lapago als Sanitäter eine Überlebensrate von 0 % hat?", p: "Dafür ist die Warteschlange immer kurz." },
  { t: "Lapago oft als Letzter auf dem Server ist?", p: "Zu Hause wartet niemand. Hier auch nicht." },

  { t: "[Pika] die beste K/D der Gruppe hat?", p: "Freunde hat er dafür keine mehr.", wenn: function () { return platz(P, kd) === 1; } },
  { t: function () { return "[Pika] " + zahl(P.k) + " Leute umgelegt hat?"; }, p: "Und nachts schläft er wie ein Baby." },
  { t: "[Pika] mit der AWM rumrennt und dann doch den Spaten nimmt?", p: "Einer muss die Löcher ja graben." },

  { t: function () { return "cabrio " + zahl(C.k) + " Kills und " + zahl(C.d) + " Tode hat?"; }, p: "Totalschaden. Lohnt sich nicht mehr.", wenn: function () { return C.d > C.k; } },
  { t: function () { return "cabrio erst " + zahl(C.m) + " Minuten gespielt hat und schon " + mal(C.d) + " tot war?"; }, p: "Eintagsfliegen haben mehr vom Leben.", wenn: function () { return C.m < 180; } },
  { t: "cabrio ohne Dach spielt?", p: "Nach dem ersten Headshot auch ohne Kopf." },

  { t: function () { return "Katzen neun Leben haben und Lionchino schon " + zahl(O.d) + " verbraucht hat?"; }, p: "Der Tierarzt hebt nicht mehr ab." },
  { t: "Lionchino der König der Tiere ist?", p: "Totgefahrene Tiere zählen auch.", wenn: function () { return O.d > O.k; } },
  { t: "Lionchino öfter stirbt als seine Internetverbindung?", p: "Und die ist von der Telekom." },

  { t: function () { return "F der Server gehört und er trotzdem " + mal(F.d) + " gestorben ist?"; }, p: "Drückt F. Fester." },
  { t: "F ein eigenes F4-Menü mit Godmode hat?", p: "Und trotzdem die meisten Tode von allen.", wenn: function () { return platz(F, function (x) { return x.d; }) === 1; } },
  { t: function () { return "F schon über " + Math.floor(F.m / 60) + " Stunden auf dem Server war?"; }, p: "Seine Pflanzen sind tot. Alle." },
  { t: "F immer dann neu startet, wenn er verliert?", p: "Zeugen gibt es keine. Mehr." },

  { t: "der Server nach vier Stunden von selbst stirbt?", p: "Er hält damit länger durch als jeder von euch." },
  { t: "Hinterbliebene hier keinen Rabatt bekommen?", p: "Bitte nicht mehr nachfragen." },
  { t: "der Feldsanitäter 250 Leben im Koffer hat?", p: "Deins ist nicht dabei." }
];

// Ueber irgendwen: Die Person wird jedes Mal neu ausgelost.
var ZUFALL = [
  { t: function (x) { return x.name + " schon " + mal(x.d) + " gestorben ist?"; }, p: "Die Lebensversicherung hat gekündigt." },
  { t: function (x) { return x.name + " bisher " + zahl(x.k) + " Leute auf dem Gewissen hat?"; }, p: "Welches Gewissen?" },
  { t: function (x) { return x.name + " im Schnitt " + (Math.round(x.d / Math.max(1, x.m) * 600) / 10).toLocaleString("de-DE") + "-mal pro Stunde stirbt?"; }, p: "Der Friedhof hat schon angebaut.", wenn: function (x) { return x.m >= 60; } },
  { t: function (x) { return "nur " + Math.round(x.h / Math.max(1, x.k) * 100) + " % der Kills von " + x.name + " Headshots sind?"; }, p: "Der Rest durfte noch schreien.", wenn: function (x) { return x.k >= 20 && x.h / x.k < 0.5; } },
  { t: function (x) { return x.name + " heimlich den Tanga klatschen lässt?"; }, p: "Die Nachbarn sind ausgezogen." },
  { t: function (x) { return x.name + " Verwundete erst fragt, ob sie die Waffe noch brauchen?"; }, p: "Dann holt er den Sani. Vielleicht." },
  { t: function (x) { return x.name + " gerade in diesem Moment an deinem Spawn wartet?"; }, p: "Er hat dir Blumen mitgebracht. Fürs Grab." },
  { t: function (x) { return "auf dem Grabstein von " + x.name + " „Lag“ steht?"; }, p: "Der Steinmetz hat gelacht." }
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
