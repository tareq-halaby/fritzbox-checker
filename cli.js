#!/usr/bin/env node
/**
 * FRITZ!Box Brand & Hardware Checker - Command Line Interface (CLI)
 * 
 * Usage:
 *   node cli.js <article-number | serial | MAC | model>
 * 
 * Examples:
 *   node cli.js "2000 2910"
 *   node cli.js "2000 2827"
 *   node cli.js "N514.654.00.123.456"
 *   node cli.js "6660"
 */

const db = require("./database.js");
global.FRITZBOX_DATABASE = db.FRITZBOX_DATABASE;
global.AVM_OUIS = db.AVM_OUIS;
global.PRODUCTION_YEAR_MAP = db.PRODUCTION_YEAR_MAP;
global.DAY_NAMES = db.DAY_NAMES;

const app = require("./app.js");

const args = process.argv.slice(2);
const input = args.join(" ").trim();

if (!input) {
  console.log(`
======================================================
  FRITZ!Box Hardware & Branding Checker (CLI)
======================================================
Verwendung:
  node cli.js <Artikelnummer | Seriennummer | MAC | Modell>

Beispiele:
  node cli.js "2000 2910"          (Prüft Artikel-Nr. der 6660 Retail)
  node cli.js "2000 2827"          (Prüft Artikel-Nr. der 6591 Vodafone)
  node cli.js "N514.654..."        (Entschlüsselt Herstellungsdatum & Garantie)
  node cli.js "00:04:0E:12:34:56"  (Prüft AVM OUI & MAC-Typ)
  node cli.js "7590"               (Listet Varianten auf)
`);
  process.exit(0);
}

const res = app.runSmartCheck(input);

console.log("\n======================================================");
console.log(`  ERGEBNIS FÜR: "${input}"`);
console.log("======================================================\n");

// 1. Article Number Result
if (res.articleResult) {
  const art = res.articleResult.article;
  const isRetail = art.status === "retail";
  const icon = isRetail ? "✅ [FREIE HANDELSWARE / RETAIL]" : (art.risk === "danger" ? "⛔ [PROVIDER-LEIHGERÄT / GESPERRT]" : "⚠️ [PROVIDER-BRANDED]");

  console.log(`Modell:       ${res.articleResult.model} (${res.articleResult.category})`);
  console.log(`Artikel-Nr.:  ${art.artNo}`);
  console.log(`Status:       ${icon}`);
  console.log(`Edition:      ${art.label}`);
  console.log(`Vertriebsweg: ${art.provider}`);
  console.log(`OEM-Firmware: ${art.oem}`);
  console.log(`Gehäusefarbe: ${art.color}`);
  console.log(`Details:      ${art.details}`);
  if (res.articleResult.tips) {
    console.log(`\n💡 KAUF-TIPP: ${res.articleResult.tips}`);
  }
  console.log("------------------------------------------------------");
}

// 2. Serial Number Result
if (res.serialResult) {
  const s = res.serialResult;
  console.log(`Seriennummer-Code:   ${s.code}`);
  console.log(`Produktionsjahr:     ${s.year}`);
  console.log(`Kalenderwoche:       KW ${s.calendarWeek}`);
  console.log(`Wochentag:           ${s.dayName}`);
  console.log(`Geschätztes Datum:   ${s.estimatedDate}`);
  console.log(`5-Jahre AVM Garantie: ${s.warrantyValid ? "✅ AKTIV (bis ca. " + s.warrantyExpiryDate + ")" : "❌ ABGELAUFEN"}`);
  console.log(`Routerfreiheit:      ${s.isPreRouterFreiheit ? "⚠️ Vor dem 01.08.2016 gefertigt (Kabel-Leihgeräte meist unbrauchbar)" : "✅ Nach Inkrafttreten (01.08.2016) gefertigt"}`);
  console.log("------------------------------------------------------");
}

// 3. MAC Result
if (res.macResult) {
  const m = res.macResult;
  console.log(`MAC-Adresse:  ${m.mac} (Prefix: ${m.prefix})`);
  console.log(`Hersteller:   ${m.vendor} ${m.isAvm ? "(Offizieller AVM OUI)" : "(Nicht in AVM OUI-Liste)"}`);
  console.log(`Hinweis:      ${m.note}`);
  console.log("------------------------------------------------------");
}

// 4. Model Matches
if (res.modelMatches.length > 0 && !res.articleResult) {
  console.log(`Gefundene Modelle für "${input}":\n`);
  res.modelMatches.forEach(m => {
    console.log(`* ${m.model} [${m.category}]`);
    m.articleNumbers.forEach(a => {
      const tag = a.status === "retail" ? "[FREI RETAIL]" : "[BRANDED]";
      console.log(`    Art.-Nr. ${a.artNo} -> ${tag} ${a.label} (${a.provider})`);
    });
    console.log("");
  });
}
