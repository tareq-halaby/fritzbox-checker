# FRITZ!Box Hardware & Branding Checker

Ein spezialisiertes Werkzeug zur Erkennung von freien Handelsmodellen (Unbranded / Retail) vs. gesperrten Provider-Leihgeräten (Vodafone, Kabel Deutschland, Unitymedia, 1&1, O2 usw.) bei AVM FRITZ!Boxen.

Besonders entwickelt für den **Gebrauchtkauf-Schutz auf eBay und Kleinanzeigen**, um den Kauf unbrauchbarer Kabel-Leihboxen zu verhindern.

---

## Funktionen

1. **Universal-Prüfer (Pre-Buy Check)**
   - **Artikelnummer-Datenbank (Art.-Nr.):** Erkennt Retail (`avm`) vs. Provider-Mietgeräte (`kdg`, `lgi`, `1und1`, `otwo`).
   - **Seriennummer-Decoder (DIN EN 60062):** Berechnet das exakte Herstellungsdatum (Jahr, Kalenderwoche, Tag), verbleibende 5-Jahre AVM-Herstellergarantie und ob das Gerät vor dem Stichtag der deutschen Routerfreiheit (01.08.2016) gefertigt wurde.
   - **MAC-Adresse & OUI-Prüfer:** Verifiziert originale AVM-Hardware-Präfixe und erklärt den Unterschied zwischen CM-MAC (Cable Modem), MTA-MAC und LAN-MAC.
   - **Smart-Parser:** Verarbeitet auch kopierte Angebotstexte oder Typenschild-Scans automatisch.

2. **Live-Netzwerk-Prüfung**
   - Fragt die FRITZ!Box direkt über LAN/WLAN ab (`/jason_boxinfo.xml` und TR-064).
   - Liest das interne OEM-Branding (`<j:OEM>`) live aus.
   - Beinhaltet Anleitungen und Befehle für den **EVA-Bootloader (ADAM2 FTP auf Port 21)** via `quote GETENV firmware_version`.

3. **Modell- & Artikelnummern-Katalog**
   - Durchsuchbare Übersicht aller gängigen Kabel-, DSL-, Glasfaser- und LTE/5G-Modelle mit Gegenüberstellung von freier Handelsware und Provider-Nummern.

4. **Gebrauchtkauf-Ratgeber**
   - 4 essenzielle Fragen an den Verkäufer vor der Bezahlung.
   - Simulation des Typenschilds zur schnellen Orientierung.
   - Gesetzliche Grundlagen zur Routerfreiheit (§ 73 TKG).

---

## Verwendung

### 1. Im Webbrowser (GUI)

- **Direkt im Browser:** Öffnen Sie einfach `index.html` per Doppelklick in einem beliebigen Browser (Chrome, Firefox, Edge). Funktioniert 100% offline ohne Installation!
- **Über WAMP / Webserver:** Rufen Sie die URL auf:
  ```
  http://localhost/fritzbox-checker/
  ```

### 2. Im Terminal (CLI)

Mit Node.js können Sie Prüfungen direkt in PowerShell oder der Eingabeaufforderung durchführen:

```powershell
# Artikelnummer prüfen:
node c:\wamp64\www\fritzbox-checker\cli.js "2000 2910"

# Provider-Leihbox erkennen:
node c:\wamp64\www\fritzbox-checker\cli.js "2000 2827"

# Seriennummer / Herstellungsdatum entschlüsseln:
node c:\wamp64\www\fritzbox-checker\cli.js "N514.654.00.123.456"

# Modell-Übersicht:
node c:\wamp64\www\fritzbox-checker\cli.js "7590"
```
