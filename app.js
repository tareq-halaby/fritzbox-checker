/**
 * FRITZ!Box Brand & Hardware Checker - Core Application Logic
 * Supports English (Default) and German with dynamic language switching.
 */

// ==================== INTERNATIONALIZATION (i18n) ====================
let currentLang = (typeof localStorage !== 'undefined' && localStorage.getItem('fb_checker_lang')) || 'en';

const I18N = {
  en: {
    // Header & Meta
    title: "FRITZ!Box Branding Checker",
    subtitle: "Secondhand Buyer Protection & Hardware Inspector",
    tagline: "Protection against blocked ISP rental routers on eBay & secondhand markets",
    heroHeading: "Check Before Buying: Unbranded or ISP-Locked?",
    heroText: "Enter the <strong>Article Number (e.g. 2000 2910, 2000 2913)</strong>, <strong>Serial Number</strong>, <strong>MAC address</strong>, or model name. Instantly verify if a device is free retail hardware or a blocked ISP rental unit (Vodafone, PŸUR, 1&1, etc.).",
    
    // Tabs
    tabCheck: "Universal Checker (Pre-Buy)",
    tabLive: "Live Network Check",
    tabDb: "Model & Article Catalog",
    tabGuide: "Buyer's Guide",

    // Search bar
    inputLabel: "Enter Article Number, Serial Number, MAC, or full label text:",
    inputPlaceholder: "e.g. 2000 2910, 2000 2913, 2000 2827, N514.654..., or model like 6660",
    checkBtn: "Check",
    clearBtn: "Clear",
    quickExamples: "Quick Test Samples:",

    // Sample pill labels
    sample6660Retail: "✅ 6660 Retail (2000 2910)",
    sample6660Pyur: "⚠️ 6660 PŸUR / Int. (2000 2913)",
    sample6591Voda: "⛔ 6591 Vodafone Rental (2000 2827)",
    sample6490Kdg: "⛔ 6490 KDG Rental (2000 2657)",
    sample75901und1: "⚠️ 7590 1&1 HomeServer (2000 2808)",
    sample7520Exclusive: "⭐ 7520 1&1 Exclusive (2000 2883)",
    sampleSerial: "📅 Serial Number (N514...)",

    // Sticker orientation guide
    stickerTitle: "Orientation Guide: Where to find details on the FRITZ!Box label",
    stickerSubtitle: "On the bottom or rear sticker of every FRITZ!Box, you will find:",
    stickerSimulation: "Sticker Simulation",
    stickerArtLabel: "Article Number (Art.-Nr.)",
    stickerArtTip: "← Primary Priority: Distinguishes Retail vs. ISP Rental!",
    stickerSerLabel: "Serial Number (Serial)",
    stickerSerTip: "← Decodes manufacturing date & 5-year AVM warranty",
    stickerMacLabel: "CM-MAC / MAC Address",
    stickerMacTip: "← Required by cable ISPs for contract activation",

    // Status Badges
    badgeRetail: "✅ FREE RETAIL / UNBRANDED (FREIE HANDELSWARE)",
    badgeDanger: "⛔ WARNING: ISP RENTAL DEVICE (BRANDED / BLOCKED)",
    badgeWarning: "⚠️ ISP BRANDED (e.g. 1&1 HomeServer / O2 / PŸUR)",
    badgeInternational: "🌐 INTERNATIONAL / REGIONAL EDITION",
    badgeHeuristic: "ℹ️ AVM ARTICLE NUMBER DETECTED (ESTIMATED)",

    // Result texts
    testedArtNo: "Checked Art.-Nr.",
    alertRetailTitle: "Safe for Secondhand Purchase – Full Router Freedom!",
    alertRetailDesc: "This device is an official unbranded AVM retail edition. It has no provider restrictions, receives firmware updates directly from AVM, and can be activated on any compatible internet provider.",
    alertDangerTitle: "HIGH RISK: ISP RENTAL / LEASED UNIT (Cable Activation Block)",
    alertDangerDesc: "This device belongs to a cable operator's rental inventory (e.g. Vodafone / Unitymedia). In Germany and most cable networks, operators will strictly REFUSE activation on a new customer contract. Do NOT buy this unit for use as a cable modem!",
    alertWarningTitle: "ISP-Distributed / International Edition",
    alertWarningDesc: "This unit was distributed via an internet service provider or international channel. For DSL, it works across all carriers. For Cable (e.g. PŸUR 2000 2913), verify that the previous owner had the CM-MAC properly released from their contract before purchasing.",
    
    // Result cards fields
    fieldEdition: "Edition / Distribution",
    fieldOem: "OEM Firmware Identifier",
    fieldProvider: "Provider / Sales Channel",
    fieldColor: "Housing Color",
    fieldDetails: "Details & Assessment:",
    fieldTip: "Buyer Tip:",

    // Serial decoder
    serialHeading: "Serial Number & Production Date Decoded",
    warrantyActive: "🛡️ 5-Year AVM Warranty Active",
    warrantyExpired: "Warranty Period Expired",
    prodYear: "Production Year",
    calWeek: "Calendar Week",
    dayOfWeek: "Day of Week",
    estDate: "Approx. Production Date",
    routerFreedomLaw: "Router Freedom Law Cutoff (01.08.2016):",
    preRouterFreedom: "⚠️ Manufactured before August 1, 2016. If this is a cable router, it is virtually certain to be an old locked rental device that cannot be activated.",
    postRouterFreedom: "✅ Manufactured after the Router Freedom law came into effect (01.08.2016). Eligible for free activation if it is a retail article number.",

    // MAC analyzer
    macHeading: "MAC Address & Manufacturer Authenticity",
    macVerified: "✅ Genuine AVM Hardware (OUI Verified)",
    macUnknown: "⚠️ Unknown OUI Prefix",
    macVendor: "Manufacturer / Vendor",
    macAssignment: "OUI Assignment",
    macNoteCable: "Important for Cable Routers (CM-MAC): Cable providers always require the Cable Modem MAC (CM-MAC) for activation, not the LAN-MAC or WAN-MAC. Always check the exact label printout!",

    // Live Network Probe
    liveHeading: "Live Network Probe (LAN / Wi-Fi)",
    liveSubheading: "Connected to a FRITZ!Box via Wi-Fi or LAN cable? Query its internal OEM branding (e.g. avm, 1und1, kdg) and firmware live.",
    liveBtn: "Probe FRITZ!Box Now",
    liveChecking: "Probing FRITZ!Box at",
    liveUnbranded: "✅ 100% UNBRANDED (avm)",
    liveBranded: "⚠️ BRANDED (OEM:",
    liveOemLabel: "OEM Branding",
    liveFritzOs: "FRITZ!OS Version",
    liveHwRev: "Hardware Revision",
    liveSerial: "Serial Number",
    liveFail: "FRITZ!Box not reachable at",
    liveFailTip: "Tip: If you are not connected to the router or have not bought it yet, use the Article Number Checker above with the seller's sticker photo!",
    evaTitle: "Expert Method: EVA Bootloader / ADAM2 FTP Check",
    evaSubtitle: "The foolproof hardware bootloader check on Port 21",
    evaDesc: "During the first 5 to 10 seconds after plugging in power, the FRITZ!Box listens on Port 21 (FTP) in the EVA bootloader. The environment variable firmware_version is stored permanently in flash:",

    // Database tab
    dbHeading: "Model & Article Number Catalog",
    dbSubheading: "Comprehensive directory of all retail and provider variants",
    dbSearchPlaceholder: "Search model or Art.-Nr...",
    dbFilterAll: "All Categories",
    dbFilterCable: "Cable (DOCSIS)",
    dbFilterDsl: "DSL / VDSL",
    dbFilterFiber: "Fiber (Glasfaser)",
    dbFilterMobile: "Cellular (LTE / 5G)",
    dbColModel: "Model & Category",
    dbColArtNo: "Article Number",
    dbColStatus: "Status",
    dbColDetails: "Provider / Description",
    dbNoMatches: "No matching models or article numbers found.",

    // Buyer guide tab
    guideHeading: "Secondhand Buyer's Checklist",
    guideSubheading: "Ask the seller these 4 essential questions before sending any money on eBay or Kleinanzeigen:",
    guideQ1Title: "1. Demand a sharp photo of the sticker",
    guideQ1Text: "Ask the seller for a clear photo of the white sticker on the bottom. Check the Article Number (Art.-Nr.) in this tool. If the seller refuses or hides the label, do NOT buy!",
    guideQ2Title: "2. Cable Routers: Demand CM-MAC deregistration proof",
    guideQ2Text: "For Cable boxes (6690, 6660, 6591, 6490): Even if it is a retail number (e.g. 2000 2910), the CM-MAC must be removed from the previous owner's ISP account. Ask: 'Has this router been officially released from your contract?'",
    guideQ3Title: "3. Verify the Original Power Supply",
    guideQ3Text: "Powerful routers like the 7590, 6660, or 6690 require 12V with 2.5A to 3.5A. Cheap replacement 1A adapters cause mysterious DSL line drops, reboots, and USB drive failures.",
    guideQ4Title: "4. Check 5-Year Warranty & Age",
    guideQ4Text: "Decode the serial number above. If the router is younger than 5 years and the seller includes the invoice, AVM will replace it under warranty if defects arise.",
    guideLawTitle: "Background: The German Router Freedom Law (§ 73 TKG)",
    guideLawText: "Since August 1, 2016, consumers in Germany have the legal right to use their own router. However, this applies ONLY to equipment sold as retail commercial hardware. ISP rental units remain the property of the provider, and providers legitimately block unreturned devices from activating on other lines.",

    // General
    noInputTitle: "No input provided",
    noInputDesc: "Please enter an Article Number (e.g. 2000 2910, 2000 2913), a Serial Number (e.g. N514...), or a model name.",
    notFoundTitle: "No Exact Database Match",
    notFoundDesc: "The input could not be found directly in the pre-indexed database.",
    fallbackArtDetected: "Valid AVM Article Number Detected (2000 Series)",

    // Enhanced 100% Assistance Keys
    shareLinkBtn: "Copy Share Link",
    copiedFeedback: "Copied!",
    guidedToggle: "Or fill individual sticker fields",
    guidedCheckBtn: "Analyze Sticker Fields",
    compatTitle: "Where Will This Device Work?",
    compatCable: "Cable ISP Activation (Vodafone / PŸUR / O2)",
    compatDsl: "DSL Line (Telekom / 1&1 / Vodafone / O2)",
    compatMesh: "Mesh Repeater / IP Client (behind another router)",
    compatUpdates: "Direct AVM Firmware Updates",
    sellerMsgTitle: "Copyable Message to Send the Seller Before Buying",
    sellerMsgCopy: "Copy Message",
    dbFilterWan: "WAN / Mesh Router (No Modem)",
    dbFilterRepeater: "FRITZ!Repeater (Mesh)",
    dbClickHint: "Click any row to run a full check",
    httpsNoticeTitle: "Browser Security Notice (HTTPS → Local HTTP)",
    httpsNoticeDesc: "You are viewing this page over HTTPS (GitHub Pages). Modern browsers block HTTPS websites from fetching local http://192.168.178.1 addresses automatically. Use one of these instant 1-click methods instead:",
    openDirectXml: "Open http://fritz.box/jason_boxinfo.xml directly",
    copyPsCmd: "Copy PowerShell Command",
    mobTabCheck: "Check",
    mobTabLive: "Live",
    mobTabDb: "Catalog",
    mobTabGuide: "Guide",
    pasteBtn: "Paste",
    dbStatusAll: "All Editions",
    dbStatusRetail: "✅ Retail Only",
    dbStatusBlocked: "⛔ Blocked Rentals",
    dbStatusBranded: "⚠️ ISP / Int.",
    badgeRetailShort: "Retail (Free)",
    badgeRentalShort: "Rental (Blocked)",
    badgeBrandedShort: "Branded (ISP)",
    hwSpecsTitle: "Hardware Specs & Power Supply"
  },

  de: {
    // Header & Meta
    title: "FRITZ!Box Branding-Checker",
    subtitle: "Gebrauchtkauf-Schutz & Hardware-Inspektor",
    tagline: "Schutz vor gesperrten Provider-Leihgeräten auf eBay & Kleinanzeigen",
    heroHeading: "Vor dem Kauf prüfen: Frei oder Gebrandet?",
    heroText: "Geben Sie die <strong>Artikel-Nr. (z. B. 2000 2910, 2000 2913)</strong>, <strong>Seriennummer</strong>, <strong>MAC</strong> oder den Modellnamen ein. Der Scanner erkennt sofort, ob es sich um freie Handelsware oder ein gesperrtes Provider-Gerät (Vodafone, PŸUR, 1&1, etc.) handelt.",

    // Tabs
    tabCheck: "Universal-Prüfer (Pre-Buy)",
    tabLive: "Live-Netzwerk-Prüfung",
    tabDb: "Modell- & Artikel-Datenbank",
    tabGuide: "Gebrauchtkauf-Ratgeber",

    // Search bar
    inputLabel: "Artikelnummer, Seriennummer, MAC oder Typenschild-Text eingeben:",
    inputPlaceholder: "z. B. 2000 2910, 2000 2913, 2000 2827, N514.654..., oder Modell wie 6660",
    checkBtn: "Prüfen",
    clearBtn: "Leeren",
    quickExamples: "Schnell-Beispiele zum Testen:",

    // Sample pill labels
    sample6660Retail: "✅ 6660 Retail (2000 2910)",
    sample6660Pyur: "⚠️ 6660 PŸUR / Int. (2000 2913)",
    sample6591Voda: "⛔ 6591 Vodafone Leihbox (2000 2827)",
    sample6490Kdg: "⛔ 6490 KDG Leihbox (2000 2657)",
    sample75901und1: "⚠️ 7590 1&1 HomeServer (2000 2808)",
    sample7520Exclusive: "⭐ 7520 1&1 Exklusiv (2000 2883)",
    sampleSerial: "📅 Seriennummer (N514...)",

    // Sticker orientation guide
    stickerTitle: "Orientierungshilfe: Wo stehen die Daten auf dem FRITZ!Box-Aufkleber?",
    stickerSubtitle: "Auf der Unterseite oder Rückseite jeder FRITZ!Box befindet sich das weiße AVM-Typenschild:",
    stickerSimulation: "Typenschild-Simulation",
    stickerArtLabel: "Artikel-Nr. (Art.-Nr.)",
    stickerArtTip: "← 1. Priorität: Bestimmt Retail vs. Provider!",
    stickerSerLabel: "Serien-Nr. (Serial)",
    stickerSerTip: "← Bestimmt Herstellungsdatum & AVM-Garantie",
    stickerMacLabel: "CM-MAC / MAC-Adresse",
    stickerMacTip: "← Bei Kabelanbietern für Aktivierung nötig",

    // Status Badges
    badgeRetail: "✅ FREIE HANDELSWARE (UNBRANDED / RETAIL)",
    badgeDanger: "⛔ ACHTUNG: PROVIDER-LEIHGERÄT (BRANDED / BLOCKED)",
    badgeWarning: "⚠️ PROVIDER-BRANDED (z. B. 1&1 HomeServer / O2 / PŸUR)",
    badgeInternational: "🌐 INTERNATIONALE / REGIONALE EDITION",
    badgeHeuristic: "ℹ️ AVM ARTIKELNUMMER ERKANNT (SERIEN-SCHÄTZUNG)",

    // Result texts
    testedArtNo: "Geprüfte Artikel-Nr.",
    alertRetailTitle: "Sicher für Gebrauchtkauf – Volle Routerfreiheit!",
    alertRetailDesc: "Dieses Gerät ist ein offizielles freies Handelsmodell von AVM ohne Provider-Einschränkungen. Es erhält Updates direkt von AVM und kann an jedem passenden Anschluss aktiviert werden.",
    alertDangerTitle: "HOHE GEFAHR BEIM GEBRAUCHTKAUF (Kabel-Aktivierungssperre)",
    alertDangerDesc: "Dieses Gerät stammt aus dem Mietgeräte-Bestand eines Kabelanbieters (z. B. Vodafone / Unitymedia). In Deutschland lehnen Kabelnetzbetreiber die Aktivierung solcher Geräte auf neuen Kundenverträgen in der Regel strikt ab! Kaufen Sie dieses Gerät NICHT für den Kabelbetrieb.",
    alertWarningTitle: "Provider-Edition / Internationale Variante",
    alertWarningDesc: "Dieses Gerät stammt aus einem Provider-Vertrieb oder einem internationalen Kanal. Bei DSL funktioniert es an allen Anbietern. Bei Kabel (z. B. PŸUR 2000 2913) verlangen Sie vor dem Kauf zwingend eine Bestätigung, dass die CM-MAC vom Altanbieter freigegeben wurde.",

    // Result cards fields
    fieldEdition: "Edition / Label",
    fieldOem: "OEM-Firmware-Kennung",
    fieldProvider: "Provider / Vertriebsweg",
    fieldColor: "Gehäusefarbe",
    fieldDetails: "Details & Prüfung:",
    fieldTip: "Kauf-Tipp:",

    // Serial decoder
    serialHeading: "Seriennummer & Herstellungsdatum entschlüsselt",
    warrantyActive: "🛡️ 5-Jahre AVM-Garantie aktiv",
    warrantyExpired: "Garantiezeitraum abgelaufen",
    prodYear: "Produktionsjahr",
    calWeek: "Kalenderwoche",
    dayOfWeek: "Wochentag",
    estDate: "Datum (ca.)",
    routerFreedomLaw: "Gesetzliche Routerfreiheit (01.08.2016):",
    preRouterFreedom: "⚠️ Vor dem 01.08.2016 gefertigt: Falls es sich um einen Kabel-Router handelt, ist dieses Gerät fast sicher ein altes Leihgerät und wird an Kabelanschlüssen NICHT mehr freigeschaltet.",
    postRouterFreedom: "✅ Nach Inkrafttreten der Routerfreiheit (01.08.2016) gefertigt. Bei Retail-Artikelnummern garantiert für freie Aktivierung zugelassen.",

    // MAC analyzer
    macHeading: "MAC-Adresse & Herstellerauthentizität",
    macVerified: "✅ Echte AVM-Hardware (OUI verifiziert)",
    macUnknown: "⚠️ Unbekannter OUI",
    macVendor: "Hersteller / Vendor",
    macAssignment: "OUI Zuordnung",
    macNoteCable: "Wichtig für Kabel-Router (CM-MAC): Kabelanbieter (Vodafone, PŸUR) benötigen zur Freischaltung immer die CM-MAC (Cable Modem MAC), nicht die LAN-MAC oder WAN-MAC!",

    // Live Network Probe
    liveHeading: "Live-Netzwerk-Prüfung (LAN / Wi-Fi)",
    liveSubheading: "Sind Sie aktuell mit dem WLAN oder LAN der FRITZ!Box verbunden? Prüfen Sie direkt per Netzwerk-Abfrage das interne OEM-Branding (z. B. avm, 1und1, kdg).",
    liveBtn: "FRITZ!Box jetzt abfragen",
    liveChecking: "Prüfe FRITZ!Box unter",
    liveUnbranded: "✅ 100% UNBRANDED (avm)",
    liveBranded: "⚠️ BRANDED (OEM:",
    liveOemLabel: "OEM-Branding",
    liveFritzOs: "FRITZ!OS Version",
    liveHwRev: "Hardware Revision",
    liveSerial: "Seriennummer",
    liveFail: "FRITZ!Box nicht erreicht unter",
    liveFailTip: "Tipp: Wenn Sie nicht im selben WLAN/LAN sind oder die Box noch nicht gekauft haben, nutzen Sie die Artikelnummern-Prüfung oben mit dem Aufkleber des Verkäufers!",
    evaTitle: "Profi-Methode: EVA Bootloader / ADAM2 FTP-Check",
    evaSubtitle: "Die 100% unbestechliche Hardware-Methode für Bootloader-Abfragen auf Port 21",
    evaDesc: "In den ersten 5 bis 10 Sekunden nach dem Einstecken des Netzteils antwortet die FRITZ!Box auf Port 21 (FTP) im EVA-Bootloader. Dort ist die Environment-Variable firmware_version fest hinterlegt:",

    // Database tab
    dbHeading: "Modell- & Artikelnummern-Katalog",
    dbSubheading: "Vollständige Übersicht aller Retail- und Provider-Varianten",
    dbSearchPlaceholder: "Modell oder Art.-Nr. suchen...",
    dbFilterAll: "Alle Kategorien",
    dbFilterCable: "Kabel (Cable)",
    dbFilterDsl: "DSL / VDSL",
    dbFilterFiber: "Glasfaser (Fiber)",
    dbFilterMobile: "Mobilfunk (LTE / 5G)",
    dbColModel: "Modell & Typ",
    dbColArtNo: "Artikel-Nr.",
    dbColStatus: "Status",
    dbColDetails: "Vertriebsweg / Details",
    dbNoMatches: "Keine passenden Modelle oder Artikelnummern gefunden.",

    // Buyer guide tab
    guideHeading: "Gebrauchtkauf-Ratgeber & Checkliste",
    guideSubheading: "Diese 4 Fragen sollten Sie jedem Verkäufer auf eBay oder Kleinanzeigen stellen, bevor Sie bezahlen:",
    guideQ1Title: "1. Foto vom Typenschild anfordern",
    guideQ1Text: "Bitten Sie den Verkäufer um ein scharfes Foto des Aufklebers auf der Unterseite. Prüfen Sie die Artikel-Nr. hier im Checker. Wenn der Verkäufer das Typenschild nicht zeigen will, kaufen Sie nicht!",
    guideQ2Title: "2. Kabelmodems: CM-MAC Abmeldebestätigung",
    guideQ2Text: "Bei Kabel-FRITZ!Boxen (6690, 6660, 6591, 6490): Selbst wenn es eine Retail-Nummer ist, muss die CM-MAC im System des Vorbesitzers ausgetragen sein. Fragen Sie: 'Wurde der Router bereits aus Ihrem Vertrag ausgetragen?'",
    guideQ3Title: "3. Original-Netzteil vorhanden?",
    guideQ3Text: "Große FRITZ!Boxen wie die 7590 oder 6660 benötigen Netzteile mit 12V und mindestens 2,5A bis 3,5A. Billige 1A-Netzteile führen zu Abstürzen und defekten Festplatten.",
    guideQ4Title: "4. AVM 5-Jahre Garantie & Alter",
    guideQ4Text: "Geben Sie die Seriennummer oben ein. Wenn das Gerät jünger als 5 Jahre ist und der Verkäufer eine Rechnung beilegen kann, haben Sie bei Defekten noch Anspruch auf direkten AVM-Austausch.",
    guideLawTitle: "Hintergrund: Die Routerfreiheit in Deutschland (§ 73 TKG)",
    guideLawText: "Seit dem 1. August 2016 dürfen Kunden in Deutschland ihren eigenen Router wählen. Doch Vorsicht: Dieser Anspruch gilt ausschließlich für Geräte, die als freie Handelsware verkauft wurden. Provider weigern sich zu Recht, ehemalige Leihgeräte an neuen Verträgen zu provisionieren.",

    // General
    noInputTitle: "Keine Eingabe gefunden",
    noInputDesc: "Bitte geben Sie eine Artikelnummer (z. B. 2000 2910, 2000 2913), eine Seriennummer (z. B. N514...) oder einen Modellnamen ein.",
    notFoundTitle: "Kein exakter Treffer in der Datenbank",
    notFoundDesc: "Die Eingabe konnte nicht direkt zugeordnet werden.",
    fallbackArtDetected: "Gültige AVM-Artikelnummer erkannt (2000er Serie)",

    // Enhanced 100% Assistance Keys
    shareLinkBtn: "Link kopieren",
    copiedFeedback: "Kopiert!",
    guidedToggle: "Oder Felder einzeln vom Typenschild eingeben",
    guidedCheckBtn: "Typenschild-Felder prüfen",
    compatTitle: "Wo funktioniert dieses Gerät?",
    compatCable: "Kabel-Aktivierung (Vodafone / PŸUR / O2)",
    compatDsl: "DSL-Anschluss (Telekom / 1&1 / Vodafone / O2)",
    compatMesh: "Mesh-Repeater / IP-Client (hinter anderem Router)",
    compatUpdates: "Direkte AVM-Firmware-Updates",
    sellerMsgTitle: "Nachrichtenvorlage für den Verkäufer (vor dem Kauf senden)",
    sellerMsgCopy: "Nachricht kopieren",
    dbFilterWan: "WAN / Mesh-Router (Ohne Modem)",
    dbFilterRepeater: "FRITZ!Repeater (Mesh)",
    dbClickHint: "Klicken Sie auf eine Zeile für die Detailprüfung",
    httpsNoticeTitle: "Browser-Sicherheitshinweis (HTTPS → Lokales HTTP)",
    httpsNoticeDesc: "Sie nutzen diese Seite über HTTPS (GitHub Pages). Moderne Browser blockieren automatische Abfragen an lokale http://192.168.178.1 Adressen. Nutzen Sie stattdessen eine dieser 1-Klick-Methoden:",
    openDirectXml: "http://fritz.box/jason_boxinfo.xml direkt öffnen",
    copyPsCmd: "PowerShell-Befehl kopieren",
    mobTabCheck: "Prüfen",
    mobTabLive: "Live",
    mobTabDb: "Katalog",
    mobTabGuide: "Ratgeber",
    pasteBtn: "Einfügen",
    safetyScoreLabel: "Kauf-Sicherheitswert",
    eolWarningTitle: "Support-Ende (End-of-Life): Keine neuen Sicherheitsupdates",
    eolWarningDesc: "Dieses ältere Modell erhält keine regulären FRITZ!OS-Funktions- oder Sicherheitsupdates mehr von AVM. Für Hauptanschlüsse wird ein moderneres Modell empfohlen.",
    dbStatusAll: "Alle Editionen",
    dbStatusRetail: "✅ Nur Retail",
    dbStatusBlocked: "⛔ Gesperrte Leihboxen",
    dbStatusBranded: "⚠️ Provider / Int.",
    badgeRetailShort: "Retail (Frei)",
    badgeRentalShort: "Leihgerät (Gesperrt)",
    badgeBrandedShort: "Branded (Provider)",
    hwSpecsTitle: "Hardware-Daten & Netzteil"
  },

  ar: {
    // Header & Meta
    title: "فاحص FRITZ!Box",
    subtitle: "حماية الشراء المستعمل وفحص الأجهزة",
    tagline: "حماية من أجهزة الراوتر المؤجرة والمقفولة من شركات الاتصالات (Vodafone / PŸUR / 1&1)",
    heroHeading: "افحص قبل الشراء: جهاز حر أم مقفول بشركة اتصالات؟",
    heroText: "أدخل <strong>رقم القطعة (مثل 2000 2910 أو 2000 2913)</strong>، أو <strong>الرقم التسلسلي</strong>، أو <strong>عنوان MAC</strong>، أو الباركود <strong>EAN</strong> أو اسم الموديل. سيكتشف الفاحص فوراً إن كان جهازاً حراً أم جهازاً مؤجراً محظوراً.",

    // Tabs
    tabCheck: "الفاحص الشامل (قبل الشراء)",
    tabLive: "فحص الشبكة المباشر",
    tabDb: "دليل الموديلات والأرقام",
    tabGuide: "دليل المشتري",

    // Search bar
    inputLabel: "أدخل رقم القطعة (Art.-Nr.) أو الرقم التسلسلي أو MAC أو EAN أو نص الملصق:",
    inputPlaceholder: "مثال: 2000 2910 أو 2000 2913 أو 4023125029105 أو N514... أو 6660",
    checkBtn: "فحص",
    clearBtn: "مسح",
    quickExamples: "أمثلة سريعة للتجربة:",

    // Sticker orientation guide
    stickerTitle: "دليل إرشادي: أين تجد البيانات على ملصق FRITZ!Box؟",
    stickerSubtitle: "ستجد هذه البيانات على الملصق الأبيض أسفل أو خلف كل جهاز FRITZ!Box:",
    stickerSimulation: "محاكاة الملصق",
    stickerArtLabel: "رقم القطعة (Art.-Nr.)",
    stickerArtTip: "← الأولوية القصوى: يحدد إن كان حراً أم مؤجراً!",
    stickerSerLabel: "الرقم التسلسلي (Serial)",
    stickerSerTip: "← يكشف تاريخ التصنيع وضمان 5 سنوات من AVM",
    stickerMacLabel: "عنوان CM-MAC / MAC",
    stickerMacTip: "← مطلوب من شركات الكيبل لتفعيل العقد",

    // Status Badges
    badgeRetail: "✅ نسخة تجارية حرة (UNBRANDED / RETAIL)",
    badgeDanger: "⛔ تحذير: جهاز إيجار محظور (ISP RENTAL / BLOCKED)",
    badgeWarning: "⚠️ نسخة مزود خدمة / دولية (1&1 / O2 / PŸUR)",
    badgeInternational: "🌐 نسخة دولية / إقليمية",
    badgeHeuristic: "ℹ️ تم التعرف على رقم قطعة AVM (تقدير ذكي)",

    // Result texts
    testedArtNo: "رقم القطعة المفحوص",
    alertRetailTitle: "آمن للشراء المستعمل – حرية راوتر كاملة!",
    alertRetailDesc: "هذا الجهاز نسخة تجارية رسمية حرة من AVM بدون قيود شركات اتصالات. يتلقى التحديثات مباشرة من AVM ويمكن تفعيله على أي مزود خدمة متوافق.",
    alertDangerTitle: "خطر مرتفع: جهاز إيجار لشركة اتصالات (محظور التفعيل على الكيبل)",
    alertDangerDesc: "هذا الجهاز يتبع مخزون الإيجار لشركة كيبل (مثل Vodafone أو Unitymedia). شركات الكيبل ترفض تفعيله على عقود جديدة. لا تشترِ هذا الجهاز للعمل كمودم كيبل!",
    alertWarningTitle: "نسخة مزود خدمة أو نسخة دولية",
    alertWarningDesc: "تم توزيع هذا الجهاز عبر مزود خدمة أو قناة دولية. في خطوط DSL يعمل على جميع الشركات، أما في الكيبل (مثل PŸUR 2000 2913) فتأكد من أن المالك السابق ألغى تسجيل CM-MAC من عقده.",

    // Result cards fields
    fieldEdition: "الإصدار / التوزيع",
    fieldOem: "معرّف OEM للنظام",
    fieldProvider: "المزود / قناة البيع",
    fieldColor: "لون الجهاز",
    fieldDetails: "التفاصيل والتقييم:",
    fieldTip: "نصيحة للمشتري:",

    // Serial decoder
    serialHeading: "تحليل الرقم التسلسلي وتاريخ التصنيع",
    warrantyActive: "🛡️ ضمان AVM (5 سنوات) ساري",
    warrantyExpired: "انتهت فترة الضمان",
    prodYear: "سنة الصنع",
    calWeek: "الأسبوع",
    dayOfWeek: "اليوم",
    estDate: "التاريخ التقريبي",
    routerFreedomLaw: "قانون حرية الراوتر (01.08.2016):",
    preRouterFreedom: "⚠️ صُنع قبل 1 أغسطس 2016: إذا كان راوتر كيبل، فمن المؤكد تقريباً أنه جهاز إيجار قديم ولن يُفعّل.",
    postRouterFreedom: "✅ صُنع بعد سريان قانون حرية الراوتر (01.08.2016). مؤهل للتفعيل الحر إذا كان رقم القطعة تجارياً.",

    // MAC analyzer
    macHeading: "عنوان MAC وأصالة الشركة المصنعة",
    macVerified: "✅ عتاد AVM أصلي (تم التحقق من OUI)",
    macUnknown: "⚠️ بادئة OUI غير معروفة",
    macVendor: "الشركة المصنعة",
    macAssignment: "تعيين OUI",
    macNoteCable: "مهم لراوترات الكيبل (CM-MAC): تطلب شركات الكيبل دائماً عنوان CM-MAC للتفعيل وليس LAN-MAC أو WAN-MAC!",

    // Live Network Probe
    liveHeading: "فحص الشبكة المباشر (LAN / Wi-Fi)",
    liveSubheading: "هل أنت متصل الآن بشبكة Wi-Fi أو LAN الخاصة بجهاز FRITZ!Box؟ افحص معرّف OEM الداخلي وإصدار النظام مباشرة.",
    liveBtn: "افحص FRITZ!Box الآن",
    liveChecking: "جاري فحص FRITZ!Box على",
    liveUnbranded: "✅ حر 100% بدون براندينغ (avm)",
    liveBranded: "⚠️ مقيد بشركة (OEM:",
    liveOemLabel: "معرّف OEM",
    liveFritzOs: "إصدار FRITZ!OS",
    liveHwRev: "إصدار العتاد",
    liveSerial: "الرقم التسلسلي",
    liveFail: "تعذر الوصول إلى FRITZ!Box على",
    liveFailTip: "نصيحة: إذا لم تكن متصلاً بالراوتر أو لم تشتره بعد، استخدم فاحص رقم القطعة أعلاه باستخدام صورة الملصق من البائع.",
    evaTitle: "طريقة الخبراء: فحص EVA Bootloader / ADAM2 FTP",
    evaSubtitle: "الفحص الجذري من البوتلودر على المنفذ 21",
    evaDesc: "خلال أول 5 إلى 10 ثوانٍ من توصيل الكهرباء، يستجيب FRITZ!Box على المنفذ 21 (FTP) حيث يُحفظ المتغير firmware_version:",

    // Database tab
    dbHeading: "دليل الموديلات وأرقام القطع",
    dbSubheading: "دليل شامل لجميع الإصدارات الحرة وإصدارات شركات الاتصالات",
    dbSearchPlaceholder: "ابحث بالموديل أو رقم القطعة...",
    dbFilterAll: "جميع الفئات",
    dbFilterCable: "كيبل (Cable DOCSIS)",
    dbFilterDsl: "خطوط DSL / VDSL",
    dbFilterFiber: "ألياف ضوئية (Fiber)",
    dbFilterWan: "راوتر WAN / Mesh (بدون مودم)",
    dbFilterRepeater: "مقويات FRITZ!Repeater",
    dbFilterMobile: "شبكات الجوال (LTE / 5G)",
    dbColModel: "الموديل والفئة",
    dbColArtNo: "رقم القطعة",
    dbColStatus: "الحالة",
    dbColDetails: "المزود / الوصف",
    dbNoMatches: "لم يتم العثور على موديلات أو أرقام مطابقة.",
    dbClickHint: "اضغط على أي صف لإجراء فحص كامل",

    // Buyer guide tab
    guideHeading: "قائمة فحص المشتري للأجهزة المستعملة",
    guideSubheading: "اسأل البائع هذه الأسئلة الأربعة قبل الدفع على eBay أو Kleinanzeigen:",
    guideQ1Title: "1. اطلب صورة واضحة للملصق",
    guideQ1Text: "اطلب من البائع صورة واضحة للملصق الأبيض أسفل الجهاز وافحص رقم القطعة (Art.-Nr.) هنا. إذا رفض البائع إظهاره فلا تشترِ!",
    guideQ2Title: "2. أجهزة الكيبل: اطلب إثبات إلغاء تسجيل CM-MAC",
    guideQ2Text: "لأجهزة الكيبل (6690، 6670، 6660، 6591، 6490): حتى لو كان الرقم تجارياً حراً، يجب أن يكون CM-MAC قد أُزيل من عقد المالك السابق.",
    guideQ3Title: "3. تأكد من وجود محول الكهرباء الأصلي",
    guideQ3Text: "الأجهزة القوية مثل 7590 و6660 و6690 تحتاج محول 12 فولت بقدرة 2.5 إلى 3.5 أمبير. المحولات الرخيصة تسبب انقطاعاً وإعادة تشغيل.",
    guideQ4Title: "4. افحص العمر وضمان 5 سنوات",
    guideQ4Text: "أدخل الرقم التسلسلي أعلاه؛ إذا كان عمر الجهاز أقل من 5 سنوات وتتوفر الفاتورة، يشمله ضمان AVM.",
    guideLawTitle: "⚖️ خلفية قانونية: قانون حرية الراوتر في ألمانيا (§ 73 TKG)",
    guideLawText: "منذ 1 أغسطس 2016 يحق للمستخدمين في ألمانيا اختيار الراوتر الخاص بهم، ولكن هذا ينطبق فقط على الأجهزة التجارية الحرة وليس أجهزة الإيجار المملوكة لشركات الاتصالات.",

    // General & Smart Enhancements
    noInputTitle: "لم يتم إدخال بيانات",
    noInputDesc: "يرجى إدخال رقم القطعة (مثل 2000 2910 أو 2000 2913) أو الرقم التسلسلي أو اسم الموديل.",
    notFoundTitle: "لا يوجد تطابق مباشر في قاعدة البيانات",
    notFoundDesc: "تعذر مطابقة الإدخال مباشرة.",
    fallbackArtDetected: "تم اكتشاف رقم قطعة AVM صالح (سلسلة 2000)",
    shareLinkBtn: "نسخ رابط الفحص",
    copiedFeedback: "تم النسخ!",
    guidedToggle: "أو أدخل حقول الملصق بشكل منفصل",
    guidedCheckBtn: "تحليل حقول الملصق",
    compatTitle: "أين سيعمل هذا الجهاز؟",
    compatCable: "تفعيل خطوط الكيبل (Vodafone / PŸUR / O2)",
    compatDsl: "خطوط DSL (Telekom / 1&1 / Vodafone / O2)",
    compatMesh: "كمقوي Mesh Repeater / IP-Client (خلف راوتر آخر)",
    compatUpdates: "تحديثات أمان FRITZ!OS مباشرة من AVM",
    sellerMsgTitle: "رسالة جاهزة لإرسالها للبائع قبل الشراء",
    sellerMsgCopy: "نسخ الرسالة",
    httpsNoticeTitle: "تنبيه أمان المتصفح (HTTPS → HTTP محلي)",
    httpsNoticeDesc: "أنت تتصفح عبر HTTPS (GitHub Pages)، والمتصفحات تمنع الاتصال التلقائي بعناوين http://192.168.178.1 المحلية. استخدم إحدى هاتين الطريقتين:",
    openDirectXml: "فتح http://fritz.box/jason_boxinfo.xml مباشرة",
    copyPsCmd: "نسخ أمر PowerShell",
    mobTabCheck: "فحص",
    mobTabLive: "مباشر",
    mobTabDb: "الدليل",
    mobTabGuide: "نصائح",
    pasteBtn: "لصق",
    safetyScoreLabel: "مؤشر أمان الشراء",
    eolWarningTitle: "انتهى الدعم (End-of-Life): لا توجد تحديثات أمان جديدة",
    eolWarningDesc: "هذا الموديل القديم لم يعد يتلقى تحديثات FRITZ!OS الأمنية من AVM. يُنصح بموديل أحدث للاتصال الرئيسي.",
    dbStatusAll: "جميع الإصدارات",
    dbStatusRetail: "✅ الحرة فقط (Retail)",
    dbStatusBlocked: "⛔ أجهزة إيجار محظورة",
    dbStatusBranded: "⚠️ مزود خدمة / دولي",
    badgeRetailShort: "تجاري (حر)",
    badgeRentalShort: "إيجار (محظور)",
    badgeBrandedShort: "مقيد (مزود)",
    hwSpecsTitle: "مواصفات العتاد ومحول الكهرباء"
  }
};

function t(key) {
  const lang = I18N[currentLang] ? currentLang : 'en';
  return I18N[lang][key] || I18N['en'][key] || key;
}

// Set active language & RTL/LTR direction
function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'de' && lang !== 'ar') lang = 'en';
  currentLang = lang;
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('fb_checker_lang', lang);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }
  updateStaticTranslations();
  const input = document.getElementById("universalInput");
  if (input && input.value.trim()) {
    performCheck(input.value.trim());
  }
  renderDatabaseTable();
}

// Update all HTML elements with data-i18n attributes
function updateStaticTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key && t(key)) {
      el.innerHTML = t(key);
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && t(key)) {
      el.setAttribute("placeholder", t(key));
    }
  });

  // Sync language dropdown button & options
  const flagSvgs = {
    en: `<svg class="w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 60 30" aria-hidden="true"><clipPath id="ukCur"><path d="M0,0 v30 h60 v-30 z"/></clipPath><path d="M0,0 v30 h60 v-30 z" fill="#012169"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" clip-path="url(#ukCur)" stroke="#C8102E" stroke-width="4"/><path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10"/><path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6"/></svg>`,
    de: `<svg class="w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 5 3" aria-hidden="true"><rect width="5" height="1" y="0" fill="#000"/><rect width="5" height="1" y="1" fill="#D00"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>`,
    ar: `<svg class="w-4 h-3 rounded-[2px] shrink-0" viewBox="0 0 6 4" aria-hidden="true"><rect width="6" height="4" fill="#006C35"/><rect x="1.5" y="1.4" width="3" height="0.45" rx="0.2" fill="#fff"/><rect x="1.8" y="2.3" width="2.4" height="0.25" rx="0.1" fill="#fff"/></svg>`
  };
  const currentFlagEl = document.getElementById("langCurrentFlag");
  const currentCodeEl = document.getElementById("langCurrentCode");
  if (currentFlagEl) currentFlagEl.innerHTML = flagSvgs[currentLang] || flagSvgs.en;
  if (currentCodeEl) currentCodeEl.textContent = currentLang.toUpperCase();

  document.querySelectorAll("[data-lang-option]").forEach(opt => {
    const isCurrent = opt.getAttribute("data-lang-option") === currentLang;
    if (isCurrent) {
      opt.classList.add("bg-indigo-50", "dark:bg-indigo-950/60", "text-indigo-600", "dark:text-indigo-400");
    } else {
      opt.classList.remove("bg-indigo-50", "dark:bg-indigo-950/60", "text-indigo-600", "dark:text-indigo-400");
    }
  });
}

// ==================== CORE CHECKER & LOGIC ====================

// Helper to sanitize and normalize article number (supports AVM EAN-13 40231250xxxxC!)
function normalizeArticleNumber(input) {
  if (!input) return "";
  const cleaned = input.replace(/[^0-9]/g, "");
  // AVM EAN-13 barcode format: 40231250 + 4-digit Art.-Nr. suffix + check digit
  if (cleaned.length === 13 && cleaned.startsWith("40231250")) {
    return "2000 " + cleaned.slice(8, 12);
  }
  if (cleaned.length === 8 && cleaned.startsWith("2000")) {
    return cleaned.slice(0, 4) + " " + cleaned.slice(4);
  }
  return input.trim();
}

// Find model and article details from database (with heuristic fallback!)
function lookupArticleNumber(rawInput) {
  const normalized = normalizeArticleNumber(rawInput);
  const compact = normalized.replace(/[^0-9]/g, "");

  // 1. Exact or compact match
  for (const item of FRITZBOX_DATABASE) {
    for (const art of item.articleNumbers) {
      const artCompact = art.artNo.replace(/[^0-9]/g, "");
      if (art.artNo === normalized || (compact.length >= 7 && artCompact === compact)) {
        return {
          found: true,
          model: item.model,
          category: item.category,
          eol: !!item.eol,
          modelDescription: item.description,
          tips: currentLang === 'de' ? (item.tips_de || item.tips || "") : (item.tips || ""),
          article: art
        };
      }
    }
  }

  // 2. Heuristic fallback for any 2000 xxxx number
  if (compact.length === 8 && compact.startsWith("2000")) {
    const suffix = parseInt(compact.slice(4), 10);
    let probableModel = "AVM FRITZ!Box (Series 2000 " + compact.slice(4) + ")";
    let probableCategory = "Router / Mesh Hardware";

    if (suffix >= 2900 && suffix <= 3000) {
      probableModel = "FRITZ!Box 6660 Cable / 7590 AX / 7530 AX Generation";
      probableCategory = "DOCSIS 3.1 / Wi-Fi 6";
    } else if (suffix >= 3000 && suffix <= 3100) {
      probableModel = "FRITZ!Box 7690 / 5590 / 5690 Generation";
      probableCategory = "Wi-Fi 7 / Fiber / Modern DSL";
    } else if (suffix >= 2800 && suffix < 2900) {
      probableModel = "FRITZ!Box 6591 Cable / 7590 / 7530 Generation";
      probableCategory = "VDSL Supervectoring / DOCSIS 3.1";
    } else if (suffix >= 2700 && suffix < 2800) {
      probableModel = "FRITZ!Box 6490 Cable / 7580 / 7430 Generation";
      probableCategory = "VDSL / DOCSIS 3.0";
    }

    return {
      found: true,
      isHeuristic: true,
      model: probableModel,
      category: probableCategory,
      modelDescription: "Unindexed AVM Article Number variant (" + normalized + ").",
      tips: currentLang === 'de'
        ? "Dieser spezifische Suffix steht typischerweise für eine Provider-Sonderedition, einen Mietrouter oder eine ausländische Variante. Fragen Sie den Verkäufer nach der genauen Modellbezeichnung und dem Original-Provider!"
        : "This specific suffix typically designates a regional ISP special edition, rental device, or international variant. Ask the seller for the exact model name and previous carrier history!",
      article: {
        artNo: normalized,
        status: "branded",
        risk: "warning",
        label: currentLang === 'de' ? "Regionale Provider- oder Auslands-Edition" : "Regional ISP or International Edition",
        label_de: "Regionale Provider- oder Auslands-Edition",
        provider: currentLang === 'de' ? "Telekommunikationsanbieter / Regionaler Vertrieb" : "ISP / Regional Telecom Carrier",
        oem: "provider / avme",
        color: "White / Red / Black",
        details: currentLang === 'de'
          ? "Artikelnummer beginnt mit 2000 (echtes AVM-Produkt), ist jedoch nicht in der deutschen Standard-Retail-Liste. Häufig von Anbietern wie PŸUR, O2, Vodafone oder internationalen Netzbetreibern vergeben. Prüfen Sie vor dem Kauf, ob es sich um ein unberechtigtes Leihgerät handelt!"
          : "Article number starts with 2000 (authentic AVM hardware), but is not in the standard German retail list. Often issued by cable/DSL ISPs (such as PŸUR, O2, Vodafone) or international operators. Verify it is not an unreturned rental device before purchasing!"
      }
    };
  }

  return {
    found: false,
    input: rawInput,
    normalized: normalized
  };
}

// Decode AVM Serial Number (DIN EN 60062)
function decodeSerialNumber(rawSerial) {
  if (!rawSerial) return null;
  const cleaned = rawSerial.trim().toUpperCase().replace(/[\s.-]/g, "");
  const match = cleaned.match(/^([A-Z])(\d{2})(\d)/);
  if (!match) return null;

  const yearChar = match[1];
  const calWeek = parseInt(match[2], 10);
  const dayDigit = parseInt(match[3], 10);

  const year = PRODUCTION_YEAR_MAP[yearChar] || null;
  const dayNameEn = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][dayDigit] || `Day ${dayDigit}`;
  const dayNameDe = DAY_NAMES[dayDigit] || `Tag ${dayDigit}`;
  const dayNameAr = ["", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"][dayDigit] || `اليوم ${dayDigit}`;
  const dayName = currentLang === 'de' ? dayNameDe : (currentLang === 'ar' ? dayNameAr : dayNameEn);

  if (!year || calWeek < 1 || calWeek > 53 || dayDigit < 1 || dayDigit > 7) {
    return {
      valid: false,
      raw: rawSerial,
      error: currentLang === 'de'
        ? "Ungültiger Produktionscode im ersten Block."
        : (currentLang === 'ar' ? "رمز تصنيع غير صالح في البداية." : "Invalid production code in first block.")
    };
  }

  const locale = currentLang === 'de' ? "de-DE" : (currentLang === 'ar' ? "ar-EG" : "en-US");
  const simpleDate = new Date(year, 0, 1 + (calWeek - 1) * 7 + (dayDigit - 1));
  const dateFormatted = simpleDate.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const warrantyExpires = new Date(simpleDate);
  warrantyExpires.setFullYear(warrantyExpires.getFullYear() + 5);
  const now = new Date();
  const hasWarranty = now < warrantyExpires;
  const isPreRouterFreiheit = (year < 2016) || (year === 2016 && calWeek < 31);

  return {
    valid: true,
    raw: rawSerial,
    code: `${yearChar}${match[2]}${dayDigit}`,
    year: year,
    calendarWeek: calWeek,
    dayName: dayName,
    estimatedDate: dateFormatted,
    warrantyValid: hasWarranty,
    warrantyExpiryDate: warrantyExpires.toLocaleDateString(locale),
    isPreRouterFreiheit: isPreRouterFreiheit
  };
}

// Analyze MAC address and CWMP account
function analyzeMacAddress(rawMac) {
  if (!rawMac) return null;
  let cleaned = rawMac.trim().toUpperCase();

  if (cleaned.includes("-")) {
    const parts = cleaned.split("-");
    if (parts[0].length === 6) {
      cleaned = parts[0] + parts.slice(1).join("");
    }
  }

  const hex = cleaned.replace(/[^0-9A-F]/g, "");
  if (hex.length < 6) return null;

  const prefix = `${hex.slice(0, 2)}:${hex.slice(2, 4)}:${hex.slice(4, 6)}`;
  const fullMac = hex.length === 12
    ? `${hex.slice(0, 2)}:${hex.slice(2, 4)}:${hex.slice(4, 6)}:${hex.slice(6, 8)}:${hex.slice(8, 10)}:${hex.slice(10, 12)}`
    : null;

  const matchedOui = AVM_OUIS.find(o => o.prefix === prefix);

  return {
    raw: rawMac,
    mac: fullMac || prefix,
    prefix: prefix,
    isAvm: !!matchedOui,
    vendor: matchedOui ? matchedOui.vendor : (currentLang === 'de' ? "Unbekannt / Non-AVM" : "Unknown / Non-AVM"),
    note: matchedOui ? matchedOui.note : (currentLang === 'de' ? "Prefix stimmt nicht mit bekannten AVM-Bereichen überein." : "Prefix does not match known AVM hardware ranges."),
    isCwmp: rawMac.includes("-") || rawMac.startsWith("00040E")
  };
}

// Parse unstructured text or multi-attribute OCR
function parseRawInput(text) {
  if (!text) return null;
  const result = {
    articleNumber: null,
    serialNumber: null,
    macAddress: null,
    modelQuery: null
  };

  const artMatch = text.match(/2000[\s.-]?[0-9]{4}/) || text.match(/\b40231250[0-9]{5}\b/);
  if (artMatch) {
    result.articleNumber = normalizeArticleNumber(artMatch[0]);
  }

  const serMatch = text.match(/\b([A-Za-z]\d{3}[.\s-]?\d{3}[.\s-]?\d{2}[.\s-]?\d{3}[.\s-]?\d{3})\b/) ||
                   text.match(/\b([A-HJ-NP-X]\d{2}[1-7])\b/);
  if (serMatch) {
    result.serialNumber = serMatch[1];
  }

  const macMatch = text.match(/([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})/) ||
                   text.match(/00040E[-0-9A-Fa-f]{6,12}/i);
  if (macMatch) {
    result.macAddress = macMatch[0];
  }

  const modelMatch = text.match(/\b(6690|6670|6660|6591|6590|6490|6430|6360|6340|6320|7690|7590|7580|7560|7530|7520|7510|7490|7430|7412|7390|7362|7360|7330|5690|5590|5530|5491|5490|4690|4060|4050|4040|3490|6890|6860|6850|6820|6000|3000|2400|1750E|1750|1200|600)\b/i);
  if (modelMatch) {
    result.modelQuery = modelMatch[0];
  }

  return result;
}

// Comprehensive Smart Check handler
function runSmartCheck(inputString) {
  if (!inputString || !inputString.trim()) {
    return { error: t("noInputDesc") };
  }

  const parsed = parseRawInput(inputString);
  const results = {
    originalInput: inputString.trim(),
    parsed: parsed,
    articleResult: null,
    serialResult: null,
    macResult: null,
    modelMatches: []
  };

  const artToCheck = parsed.articleNumber || inputString;
  const artLookup = lookupArticleNumber(artToCheck);
  if (artLookup.found) {
    results.articleResult = artLookup;
  }

  const serToCheck = parsed.serialNumber || inputString;
  const serDecoded = decodeSerialNumber(serToCheck);
  if (serDecoded && serDecoded.valid) {
    results.serialResult = serDecoded;
  }

  const macToCheck = parsed.macAddress || inputString;
  const macAnalysis = analyzeMacAddress(macToCheck);
  if (macAnalysis && (macAnalysis.isAvm || macToCheck.includes(":") || macToCheck.includes("-"))) {
    results.macResult = macAnalysis;
  }

  const query = (parsed.modelQuery || inputString).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (query.length >= 3) {
    for (const item of FRITZBOX_DATABASE) {
      const cleanModel = item.model.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (cleanModel.includes(query) || (parsed.modelQuery && cleanModel.includes(parsed.modelQuery.toLowerCase()))) {
        results.modelMatches.push(item);
      }
    }
  }

  return results;
}

// ==================== UI RENDERING & EVENT CONTROLLER ====================

if (typeof document !== 'undefined') {
  document.addEventListener("DOMContentLoaded", () => {
    initUI();
  });
}

function initUI() {
  const searchInput = document.getElementById("universalInput");
  const checkBtn = document.getElementById("checkBtn");
  const clearBtn = document.getElementById("clearBtn");
  const resultsContainer = document.getElementById("resultsContainer");
  const samplePills = document.querySelectorAll(".sample-pill");
  const tabs = document.querySelectorAll(".nav-tab");
  const tabContents = document.querySelectorAll(".tab-content");
  const langToggleBtn = document.getElementById("langToggle");

  // Language dropdown menu
  const langBtn = document.getElementById("langDropdownBtn");
  const langMenu = document.getElementById("langDropdownMenu");
  const langChevron = document.getElementById("langChevron");
  const langWrapper = document.getElementById("langDropdownWrapper");

  const closeLangMenu = () => {
    if (langMenu) langMenu.classList.add("hidden");
    if (langBtn) langBtn.setAttribute("aria-expanded", "false");
    if (langChevron) langChevron.classList.remove("rotate-180");
  };

  if (langBtn && langMenu) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = langMenu.classList.contains("hidden");
      if (isHidden) {
        langMenu.classList.remove("hidden");
        langBtn.setAttribute("aria-expanded", "true");
        if (langChevron) langChevron.classList.add("rotate-180");
      } else {
        closeLangMenu();
      }
    });

    document.querySelectorAll("[data-lang-option]").forEach(opt => {
      opt.addEventListener("click", (e) => {
        e.stopPropagation();
        const chosen = opt.getAttribute("data-lang-option");
        closeLangMenu();
        setLanguage(chosen);
      });
    });

    document.addEventListener("click", (e) => {
      if (langWrapper && !langWrapper.contains(e.target)) {
        closeLangMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLangMenu();
    });
  }

  // Apply saved direction & language immediately
  if (typeof document !== 'undefined') {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  }
  updateStaticTranslations();

  // Tab switching (Desktop + Mobile bottom nav)
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      switchToTab(tab.getAttribute("data-tab"));
    });
  });
  document.querySelectorAll(".nav-tab-mobile").forEach(tab => {
    tab.addEventListener("click", () => {
      switchToTab(tab.getAttribute("data-tab"));
    });
  });

  // Paste from Clipboard button
  const pasteBtn = document.getElementById("pasteBtn");
  if (pasteBtn && navigator.clipboard) {
    pasteBtn.addEventListener("click", async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text && searchInput) {
          searchInput.value = text.trim();
          performCheck(text.trim());
        }
      } catch (e) {
        if (searchInput) searchInput.focus();
      }
    });
  }

  // Guided Sticker Fields toggle & submit
  const guidedToggleBtn = document.getElementById("guidedToggleBtn");
  const guidedForm = document.getElementById("guidedForm");
  const guidedCheckBtn = document.getElementById("guidedCheckBtn");
  if (guidedToggleBtn && guidedForm) {
    guidedToggleBtn.addEventListener("click", () => {
      guidedForm.classList.toggle("hidden");
    });
  }
  if (guidedCheckBtn) {
    guidedCheckBtn.addEventListener("click", () => {
      const m = document.getElementById("gfModel")?.value.trim() || "";
      const a = document.getElementById("gfArt")?.value.trim() || "";
      const s = document.getElementById("gfSerial")?.value.trim() || "";
      const mac = document.getElementById("gfMac")?.value.trim() || "";
      const combined = [m, a, s, mac].filter(Boolean).join(" ");
      if (searchInput) searchInput.value = combined;
      performCheck(combined);
    });
  }

  // Sample pill quick clicks
  samplePills.forEach(pill => {
    pill.addEventListener("click", () => {
      const val = pill.getAttribute("data-val");
      if (searchInput) {
        searchInput.value = val;
        performCheck(val);
      }
    });
  });

  // Check button click
  if (checkBtn) {
    checkBtn.addEventListener("click", () => {
      if (searchInput) performCheck(searchInput.value);
    });
  }

  // Clear button click
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      if (resultsContainer) {
        resultsContainer.innerHTML = "";
        resultsContainer.classList.add("hidden");
      }
      if (typeof window !== 'undefined' && window.history?.replaceState) {
        const cleanUrl = window.location.pathname;
        window.history.replaceState({}, "", cleanUrl);
      }
    });
  }

  // Enter key in input
  if (searchInput) {
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        performCheck(searchInput.value);
      }
    });
  }

  // Live probe button
  const probeBtn = document.getElementById("probeBtn");
  if (probeBtn) {
    probeBtn.addEventListener("click", () => {
      const ip = document.getElementById("probeIp").value || "192.168.178.1";
      runLiveProbe(ip);
    });
  }

  // Render Database Explorer Table
  renderDatabaseTable();

  // Search & status filters for Database Explorer
  const dbSearch = document.getElementById("dbSearchInput");
  const dbCategoryFilter = document.getElementById("dbCategoryFilter");
  if (dbSearch) {
    dbSearch.addEventListener("input", () => renderDatabaseTable());
  }
  if (dbCategoryFilter) {
    dbCategoryFilter.addEventListener("change", () => renderDatabaseTable());
  }
  document.querySelectorAll(".db-status-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      currentDbStatusFilter = pill.getAttribute("data-status-filter") || "all";
      document.querySelectorAll(".db-status-pill").forEach(p => {
        const isActive = p === pill;
        if (isActive) {
          p.classList.add("bg-indigo-600", "text-white");
          p.classList.remove("bg-emerald-50", "dark:bg-emerald-950/40", "text-emerald-700", "dark:text-emerald-300", "bg-red-50", "dark:bg-red-950/40", "text-red-700", "dark:text-red-300", "bg-amber-50", "dark:bg-amber-950/40", "text-amber-700", "dark:text-amber-300");
        } else {
          p.classList.remove("bg-indigo-600", "text-white");
          const f = p.getAttribute("data-status-filter");
          if (f === "retail") p.classList.add("bg-emerald-50", "dark:bg-emerald-950/40", "text-emerald-700", "dark:text-emerald-300");
          else if (f === "danger") p.classList.add("bg-red-50", "dark:bg-red-950/40", "text-red-700", "dark:text-red-300");
          else if (f === "warning") p.classList.add("bg-amber-50", "dark:bg-amber-950/40", "text-amber-700", "dark:text-amber-300");
        }
      });
      renderDatabaseTable();
    });
  });

  // Auto-run check if ?q=... is in URL
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (q && q.trim() && searchInput) {
      searchInput.value = q.trim();
      performCheck(q.trim());
    }
  }
}

function switchToTab(targetId) {
  const tabs = document.querySelectorAll(".nav-tab");
  const mobileTabs = document.querySelectorAll(".nav-tab-mobile");
  const tabContents = document.querySelectorAll(".tab-content");

  tabs.forEach(t => {
    const isTarget = t.getAttribute("data-tab") === targetId;
    if (isTarget) {
      t.classList.add("active", "bg-indigo-600", "text-white", "shadow-sm");
      t.classList.remove("text-slate-600", "dark:text-slate-300", "hover:bg-slate-200/70", "dark:hover:bg-slate-800");
    } else {
      t.classList.remove("active", "bg-indigo-600", "text-white", "shadow-sm");
      t.classList.add("text-slate-600", "dark:text-slate-300", "hover:bg-slate-200/70", "dark:hover:bg-slate-800");
    }
  });

  mobileTabs.forEach(t => {
    const isTarget = t.getAttribute("data-tab") === targetId;
    if (isTarget) {
      t.classList.add("active", "text-indigo-600", "dark:text-indigo-400", "bg-indigo-50", "dark:bg-indigo-950/50");
      t.classList.remove("text-slate-500", "dark:text-slate-400");
    } else {
      t.classList.remove("active", "text-indigo-600", "dark:text-indigo-400", "bg-indigo-50", "dark:bg-indigo-950/50");
      t.classList.add("text-slate-500", "dark:text-slate-400");
    }
  });

  tabContents.forEach(c => {
    if (c.id === targetId) {
      c.classList.remove("hidden");
    } else {
      c.classList.add("hidden");
    }
  });

  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function copyTextWithFeedback(text, btnEl) {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(() => {
    if (!btnEl) return;
    const orig = btnEl.innerHTML;
    btnEl.innerHTML = `✅ ${escapeHtml(t("copiedFeedback"))}`;
    setTimeout(() => { btnEl.innerHTML = orig; }, 1800);
  });
}

// Perform unified smart check and render results
function performCheck(query) {
  const container = document.getElementById("resultsContainer");
  if (!container) return;

  if (!query || !query.trim()) {
    container.innerHTML = `
      <div class="p-6 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl text-amber-800 dark:text-amber-200">
        <p class="font-semibold text-lg">⚠️ ${escapeHtml(t("noInputTitle"))}</p>
        <p class="text-sm mt-1">${escapeHtml(t("noInputDesc"))}</p>
      </div>
    `;
    container.classList.remove("hidden");
    return;
  }

  // Sync URL ?q=...
  if (typeof window !== 'undefined' && window.history?.replaceState) {
    const newUrl = `${window.location.pathname}?q=${encodeURIComponent(query.trim())}`;
    window.history.replaceState({}, "", newUrl);
  }

  const res = runSmartCheck(query);

  // Dynamic SEO title for shareable links & search crawlers
  if (typeof document !== 'undefined') {
    if (res.articleResult) {
      const a = res.articleResult;
      const statusTag = a.article.status === "retail" ? "Unbranded Retail" : "ISP Branded";
      document.title = `${a.article.artNo} — ${a.model} (${statusTag}) | FRITZ!Box Branding Checker`;
    } else if (res.modelMatches && res.modelMatches.length > 0) {
      document.title = `${res.modelMatches[0].model} | FRITZ!Box Branding Checker`;
    } else {
      document.title = `${query.trim()} | FRITZ!Box Branding & Hardware Checker`;
    }
  }

  renderResults(res, container);
  container.classList.remove("hidden");
  container.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Render check results
function renderResults(res, container) {
  let html = "";

  const hasArticle = !!res.articleResult;
  const hasSerial = !!res.serialResult;
  const hasMac = !!res.macResult;
  const hasModels = res.modelMatches && res.modelMatches.length > 0;

  if (!hasArticle && !hasSerial && !hasMac && !hasModels) {
    html += `
      <div class="p-6 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-2xl text-slate-700 dark:text-slate-200">
        <div class="flex items-start gap-4">
          <div class="text-3xl">🔍</div>
          <div>
            <h3 class="text-lg font-bold">${escapeHtml(t("notFoundTitle"))}</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Input: <strong>"${escapeHtml(res.originalInput)}"</strong> could not be matched.
            </p>
            <div class="mt-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-sm">
              <p class="font-semibold text-slate-800 dark:text-slate-200">💡 Sticker Tips:</p>
              <ul class="list-disc list-inside mt-2 space-y-1 text-slate-600 dark:text-slate-400">
                <li><strong>Article Number:</strong> Starts with <code>2000</code> followed by 4 digits (e.g. <code>2000 2910</code>, <code>2000 2913</code>).</li>
                <li><strong>Serial Number:</strong> Starts with a letter (e.g. <code>N514...</code> or <code>M243...</code>).</li>
                <li><strong>Model:</strong> e.g. <code>7590</code>, <code>6660</code>, <code>6591</code>, <code>5590</code>.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    return;
  }

  // 1. Primary Verdict Card (if article number found)
  if (hasArticle) {
    const art = res.articleResult.article;
    const model = res.articleResult.model;
    const category = res.articleResult.category;
    const tips = currentLang === 'de' ? (res.articleResult.tips_de || res.articleResult.tips) : res.articleResult.tips;
    const artLabel = currentLang === 'de' ? (art.label_de || art.label) : art.label;
    const artDetails = currentLang === 'de' ? (art.details_de || art.details) : art.details;

    let badgeClass = "";
    let badgeText = "";
    let alertBox = "";

    if (art.status === "retail") {
      badgeClass = "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30";
      badgeText = t("badgeRetail");
      alertBox = `
        <div class="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-200 text-sm">
          <p class="font-bold flex items-center gap-2">
            <span>🛡️</span> ${escapeHtml(t("alertRetailTitle"))}
          </p>
          <p class="mt-1">
            ${escapeHtml(t("alertRetailDesc"))}
          </p>
        </div>
      `;
    } else if (art.risk === "danger") {
      badgeClass = "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30";
      badgeText = t("badgeDanger");
      alertBox = `
        <div class="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-800 dark:text-red-200 text-sm">
          <p class="font-bold flex items-center gap-2">
            <span>⚠️</span> ${escapeHtml(t("alertDangerTitle"))}
          </p>
          <p class="mt-1">
            ${escapeHtml(t("alertDangerDesc"))}
          </p>
        </div>
      `;
    } else if (art.risk === "warning") {
      badgeClass = "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30";
      badgeText = res.articleResult.isHeuristic ? t("badgeHeuristic") : t("badgeWarning");
      alertBox = `
        <div class="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-200 text-sm">
          <p class="font-bold flex items-center gap-2">
            <span>ℹ️</span> ${escapeHtml(t("alertWarningTitle"))}
          </p>
          <p class="mt-1">
            ${escapeHtml(t("alertWarningDesc"))}
          </p>
        </div>
      `;
    } else {
      badgeClass = "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30";
      badgeText = t("badgeInternational");
    }

    const compatHtml = buildCompatibilityMatrix(category, art, res.articleResult.eol);
    const sellerMsg = buildSellerMessage(model, category, art);
    const score = computeSafetyScore(res.articleResult, res.serialResult);
    const scoreBadgeClass = score >= 80
      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
      : (score >= 45
        ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30"
        : "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30");
    const eolBox = res.articleResult.eol ? `
      <div class="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-200 text-xs">
        <p class="font-bold">⏳ ${escapeHtml(t("eolWarningTitle"))}</p>
        <p class="mt-0.5">${escapeHtml(t("eolWarningDesc"))}</p>
      </div>
    ` : "";

    html += `
      <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div class="p-6 border-b border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <div class="inline-block px-3 py-1 rounded-full text-xs font-bold border ${badgeClass}">
                ${badgeText}
              </div>
              <div class="inline-block px-3 py-1 rounded-full text-xs font-bold border ${scoreBadgeClass}">
                ${escapeHtml(t("safetyScoreLabel"))}: ${score}/100
              </div>
            </div>
            <h2 class="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2 flex-wrap">
              ${escapeHtml(model)}
              <span class="text-sm font-normal px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                ${escapeHtml(category)}
              </span>
            </h2>
          </div>
          <div class="flex items-center gap-4">
            <button onclick="copyTextWithFeedback(window.location.href, this)" class="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 transition flex items-center gap-1.5">
              <i class="fa-solid fa-share-nodes"></i> ${escapeHtml(t("shareLinkBtn"))}
            </button>
            <div class="text-right">
              <span class="text-xs uppercase tracking-wider text-slate-400 block font-semibold">${escapeHtml(t("testedArtNo"))}</span>
              <span class="text-xl font-mono font-bold text-indigo-600 dark:text-indigo-400">${escapeHtml(art.artNo)}</span>
            </div>
          </div>
        </div>

        <div class="p-6 space-y-4">
          ${alertBox}
          ${eolBox}
          ${buildSpecsStrip(model)}

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs font-medium">${escapeHtml(t("fieldEdition"))}</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(artLabel)}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs font-medium">${escapeHtml(t("fieldOem"))}</span>
              <span class="font-mono font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(art.oem || "avm")}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs font-medium">${escapeHtml(t("fieldProvider"))}</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(art.provider)}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs font-medium">${escapeHtml(t("fieldColor"))}</span>
              <span class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(art.color || "Standard")}</span>
            </div>
          </div>

          ${compatHtml}

          <div class="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800 text-sm">
            <p class="font-semibold text-slate-700 dark:text-slate-300">${escapeHtml(t("fieldDetails"))}</p>
            <p class="text-slate-600 dark:text-slate-400 mt-1">${escapeHtml(artDetails)}</p>
            ${tips ? `<p class="mt-2 text-indigo-600 dark:text-indigo-400 font-medium">💡 ${escapeHtml(t("fieldTip"))} ${escapeHtml(tips)}</p>` : ""}
          </div>

          <!-- Seller Message Generator -->
          <div class="p-4 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-xl border border-indigo-200 dark:border-indigo-800/70 text-sm">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="font-bold text-indigo-700 dark:text-indigo-300 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <i class="fa-regular fa-comment-dots"></i> ${escapeHtml(t("sellerMsgTitle"))}
              </span>
              <button onclick="copyTextWithFeedback(document.getElementById('sellerMsgBox').textContent, this)" class="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition">
                📋 ${escapeHtml(t("sellerMsgCopy"))}
              </button>
            </div>
            <p id="sellerMsgBox" class="text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/80 p-3 rounded-lg border border-indigo-100 dark:border-slate-800 font-sans leading-relaxed">${escapeHtml(sellerMsg)}</p>
          </div>
        </div>
      </div>
    `;
  }

  // 2. Serial Number Decoder Card
  if (hasSerial) {
    const s = res.serialResult;
    const warrantyClass = s.warrantyValid
      ? "text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800"
      : "text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800";

    html += `
      <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div class="p-6 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-2xl">📅</span>
            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(t("serialHeading"))}</h3>
              <p class="text-xs text-slate-400 font-mono">Code: ${escapeHtml(s.code)} (raw: ${escapeHtml(s.raw)})</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold border ${warrantyClass}">
            ${s.warrantyValid ? escapeHtml(t("warrantyActive")) : escapeHtml(t("warrantyExpired"))}
          </span>
        </div>

        <div class="p-6">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-4">
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("prodYear"))}</span>
              <span class="text-lg font-bold text-indigo-600 dark:text-indigo-400">${s.year}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("calWeek"))}</span>
              <span class="text-lg font-bold text-indigo-600 dark:text-indigo-400">CW ${s.calendarWeek}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("dayOfWeek"))}</span>
              <span class="font-bold text-slate-800 dark:text-slate-200 text-sm mt-1 block">${escapeHtml(s.dayName)}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("estDate"))}</span>
              <span class="font-bold text-slate-800 dark:text-slate-200 text-sm mt-1 block">${escapeHtml(s.estimatedDate)}</span>
            </div>
          </div>

          <div class="p-4 rounded-xl border text-sm ${s.isPreRouterFreiheit ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200' : 'bg-slate-50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300'}">
            <p class="font-semibold">${escapeHtml(t("routerFreedomLaw"))}</p>
            <p class="mt-1">
              ${s.isPreRouterFreiheit ? escapeHtml(t("preRouterFreedom")) : escapeHtml(t("postRouterFreedom"))}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // 3. MAC & CWMP Card
  if (hasMac) {
    const m = res.macResult;
    html += `
      <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div class="p-6 border-b border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🌐</span>
            <div>
              <h3 class="text-lg font-bold text-slate-900 dark:text-white">${escapeHtml(t("macHeading"))}</h3>
              <p class="text-xs text-slate-400 font-mono">${escapeHtml(m.mac)} (Prefix: ${escapeHtml(m.prefix)})</p>
            </div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold border ${m.isAvm ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30' : 'bg-amber-500/10 text-amber-600 border-amber-500/30'}">
            ${m.isAvm ? escapeHtml(t("macVerified")) : escapeHtml(t("macUnknown"))}
          </span>
        </div>
        <div class="p-6 text-sm space-y-3">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("macVendor"))}</span>
              <span class="font-bold text-slate-800 dark:text-slate-200">${escapeHtml(m.vendor)}</span>
            </div>
            <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 block text-xs">${escapeHtml(t("macAssignment"))}</span>
              <span class="font-medium text-slate-800 dark:text-slate-200">${escapeHtml(m.note)}</span>
            </div>
          </div>
          <div class="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <p class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(t("macNoteCable"))}</p>
          </div>
        </div>
      </div>
    `;
  }

  // 4. Model Catalog Matches (if model query matched)
  if (hasModels && !hasArticle) {
    html += `
      <div class="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden mb-6">
        <div class="p-6 border-b border-slate-100 dark:border-slate-700/60">
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">Matching Models & Article Numbers Comparison</h3>
          <p class="text-xs text-slate-400">Compare the number on your sticker with the known hardware editions:</p>
        </div>
        <div class="p-6 space-y-6">
    `;

    res.modelMatches.forEach(item => {
      html += `
        <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
          <div class="flex items-center justify-between mb-3">
            <h4 class="text-base font-bold text-slate-900 dark:text-white">${escapeHtml(item.model)}</h4>
            <span class="text-xs px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-medium">
              ${escapeHtml(item.category)}
            </span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 mb-3">${escapeHtml(item.description)}</p>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
      `;

      item.articleNumbers.forEach(art => {
        const isRetail = art.status === "retail";
        const border = isRetail ? "border-emerald-300 dark:border-emerald-700 bg-emerald-50/60 dark:bg-emerald-950/20" : "border-red-200 dark:border-red-800 bg-red-50/40 dark:bg-red-950/20";
        const icon = isRetail ? "✅" : (art.risk === "danger" ? "⛔" : "⚠️");
        const artLbl = currentLang === 'de' ? (art.label_de || art.label) : art.label;
        const artDet = currentLang === 'de' ? (art.details_de || art.details) : art.details;

        html += `
          <div class="p-3 rounded-lg border ${border}">
            <div class="flex items-center justify-between mb-1">
              <span class="font-mono font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(art.artNo)}</span>
              <span class="font-semibold ${isRetail ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}">${icon} ${escapeHtml(artLbl)}</span>
            </div>
            <p class="text-slate-600 dark:text-slate-400">${escapeHtml(artDet)}</p>
          </div>
        `;
      });

      html += `
          </div>
        </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  }

  container.innerHTML = html;
}

// Compute Smart Buy Safety Score (0 - 100)
function computeSafetyScore(articleResult, serialResult) {
  let score = 95;
  if (!articleResult || !articleResult.article) return 50;
  const art = articleResult.article;
  const isCable = (articleResult.category || "").toLowerCase().includes("cable");

  if (art.risk === "danger") {
    score = isCable ? 10 : 40;
  } else if (art.risk === "warning") {
    score = isCable ? 50 : 80;
  } else if (art.status === "retail") {
    score = 98;
  }

  if (articleResult.eol) {
    score = Math.max(10, score - 20);
  }
  if (serialResult) {
    if (serialResult.isPreRouterFreiheit && isCable) {
      score = Math.min(score, 15);
    }
    if (serialResult.warrantyValid && score >= 80) {
      score = Math.min(100, score + 2);
    }
  }
  return score;
}

// Build Compatibility Matrix for 100% Buyer Clarity
function buildCompatibilityMatrix(category, art, isEol) {
  const catLower = (category || "").toLowerCase();
  const isCable = catLower.includes("cable");
  const isDsl = catLower.includes("dsl");
  const isFiber = catLower.includes("fiber");
  const isRepeater = catLower.includes("repeater");
  const isWan = catLower.includes("wan");
  const isRetail = art.status === "retail";
  const isDanger = art.risk === "danger";

  const yes = (text) => `<div class="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-medium flex items-center gap-2"><span>✅</span><span>${escapeHtml(text)}</span></div>`;
  const warn = (text) => `<div class="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-300 text-xs font-medium flex items-center gap-2"><span>⚠️</span><span>${escapeHtml(text)}</span></div>`;
  const no = (text) => `<div class="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-300 text-xs font-medium flex items-center gap-2"><span>⛔</span><span>${escapeHtml(text)}</span></div>`;
  const na = (text) => `<div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-400 text-xs flex items-center gap-2"><span>➖</span><span>${escapeHtml(text)}</span></div>`;

  let cableCell = na(t("compatCable"));
  if (isCable) {
    cableCell = isRetail ? yes(t("compatCable")) : (isDanger ? no(t("compatCable")) : warn(t("compatCable")));
  }

  let dslCell = na(t("compatDsl"));
  if (isDsl) {
    dslCell = yes(t("compatDsl"));
  }

  let meshCell = yes(t("compatMesh"));
  let updatesCell = (isDanger || isEol) ? warn(t("compatUpdates")) : yes(t("compatUpdates"));

  return `
    <div class="space-y-2">
      <span class="text-xs font-bold uppercase tracking-wider text-slate-400 block">${escapeHtml(t("compatTitle"))}</span>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        ${cableCell}
        ${dslCell}
        ${meshCell}
        ${updatesCell}
      </div>
    </div>
  `;
}

// Build Copyable Seller Message (EN, DE, AR)
function buildSellerMessage(model, category, art) {
  const catLower = (category || "").toLowerCase();
  const isCable = catLower.includes("cable");
  const isFiber = catLower.includes("fiber");
  const isDe = currentLang === 'de';
  const isAr = currentLang === 'ar';

  if (isCable && art.risk === "danger") {
    if (isAr) return `مرحباً، حسب رقم القطعة (${art.artNo}) فإن جهاز ${model} هو نسخة إيجار تابعة لـ (${art.provider}). هل تم شراؤه وفك ارتباطه رسمياً من العقد، أم يُباع فقط كمقوي شبكة Mesh؟`;
    return isDe
      ? `Hallo, laut Artikelnummer (${art.artNo}) handelt es sich bei dieser ${model} um ein Provider-Leihgerät (${art.provider}). Wurde das Gerät offiziell abgekauft/freigegeben, oder wird es nur als Mesh-Repeater verkauft?`
      : `Hi, according to the article number (${art.artNo}), this ${model} is an ISP rental edition (${art.provider}). Was it officially bought out and released from your cable contract, or is it only usable as a Mesh repeater?`;
  }
  if (isCable) {
    if (isAr) return `مرحباً، أنا مهتم بجهاز ${model} (رقم القطعة ${art.artNo}). هل يمكنك التأكيد بأن عنوان CM-MAC قد تم حذفه بالكامل من عقد الكيبل السابق لديكم (Vodafone/PŸUR) وأن محول الكهرباء الأصلي مرفق؟`;
    return isDe
      ? `Hallo, ich habe Interesse an der ${model} (Art.-Nr. ${art.artNo}). Könnten Sie mir bitte kurz bestätigen, dass die CM-MAC-Adresse bereits vollständig aus Ihrem Kabelvertrag (Vodafone/PŸUR) ausgetragen wurde und das Original-Netzteil dabei ist?`
      : `Hi, I am interested in your ${model} (Art.-Nr. ${art.artNo}). Could you please confirm that the CM-MAC has already been deregistered from your previous cable ISP contract, and that the original power supply is included?`;
  }
  if (isFiber) {
    if (isAr) return `مرحباً، أنا مهتم بجهاز ${model} (رقم القطعة ${art.artNo}). هل وحدات الألياف الضوئية FRITZ!SFP الأصلية (AON/GPON) ومحول الكهرباء مرفقة وهل معرّف Modem-ID على الملصق مقروء بوضوح؟`;
    return isDe
      ? `Hallo, ich interessiere mich für die ${model} (Art.-Nr. ${art.artNo}). Sind die originalen FRITZ!SFP-Module (AON/GPON) sowie das Netzteil dabei und ist das Typenschild (inkl. Modem-ID) vollständig lesbar?`
      : `Hi, I am interested in the ${model} (Art.-Nr. ${art.artNo}). Are the original FRITZ!SFP fiber modules (AON/GPON) and power supply included, and is the Modem-ID on the bottom sticker clearly readable?`;
  }
  if (isAr) return `مرحباً، أنا مهتم بجهاز ${model} (رقم القطعة ${art.artNo}). هل محول الكهرباء الأصلي 12V مرفق وهل جميع منافذ الشبكة والواي فاي تعمل بشكل سليم؟`;
  return isDe
    ? `Hallo, ich habe Interesse an dem Gerät (${model}, Art.-Nr. ${art.artNo}). Ist das originale 12V-Netzteil dabei und funktioniert das Gerät technisch einwandfrei (inkl. WLAN & LAN-Ports)?`
    : `Hi, I am interested in this ${model} (Art.-Nr. ${art.artNo}). Is the original 12V AVM power supply included, and do all LAN ports and Wi-Fi bands work without issues?`;
}

// Live Network Probe via API / Client Fetch
async function runLiveProbe(ip) {
  const resultDiv = document.getElementById("probeResult");
  const btn = document.getElementById("probeBtn");
  if (!resultDiv) return;

  resultDiv.classList.remove("hidden");
  resultDiv.innerHTML = `
    <div class="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
      <div class="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      <span>${escapeHtml(t("liveChecking"))} <strong>http://${escapeHtml(ip)}/jason_boxinfo.xml</strong> ...</span>
    </div>
  `;

  if (btn) btn.disabled = true;

  try {
    const resp = await fetch(`api.php?action=probe&ip=${encodeURIComponent(ip)}`);
    const data = await resp.json();

    if (data.success && data.data) {
      renderLiveProbeSuccess(data.data, ip, resultDiv);
    } else {
      renderLiveProbeError(data.error || "FRITZ!Box not reachable.", ip, resultDiv);
    }
  } catch (err) {
    try {
      const direct = await fetch(`http://${ip}/jason_boxinfo.xml`, { mode: 'cors' });
      const text = await direct.text();
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(text, "text/xml");
      const name = xmlDoc.querySelector("Name")?.textContent || "FRITZ!Box";
      const oem = xmlDoc.querySelector("OEM")?.textContent?.toLowerCase() || "unknown";
      const version = xmlDoc.querySelector("Version")?.textContent || "";
      const serial = xmlDoc.querySelector("Serial")?.textContent || "";

      renderLiveProbeSuccess({
        name: name,
        oem: oem,
        firmwareVersion: version,
        serial: serial,
        isRetail: oem === "avm",
        brandingLabel: oem === "avm" ? "Free Retail / Unbranded" : `Branded (${oem})`
      }, ip, resultDiv);
    } catch (directErr) {
      renderLiveProbeError(`Connection failed. Ensure you are connected to the FRITZ!Box Wi-Fi or LAN cable (IP: ${ip}).`, ip, resultDiv);
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderLiveProbeSuccess(data, ip, container) {
  const isRetail = data.oem === "avm";
  const badgeClass = isRetail
    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
    : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30";
  const serialDecoded = data.serial ? decodeSerialNumber(data.serial) : null;
  const serialExtra = serialDecoded && serialDecoded.valid
    ? `<span class="block text-[11px] font-normal text-slate-400 mt-0.5">${serialDecoded.year} • CW ${serialDecoded.calendarWeek}</span>`
    : "";

  container.classList.remove("hidden");
  container.innerHTML = `
    <div class="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm animate-fadeIn">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <span class="px-3 py-1 rounded-full text-xs font-bold border ${badgeClass}">
            ${isRetail ? escapeHtml(t("liveUnbranded")) : `${escapeHtml(t("liveBranded"))} ${escapeHtml(data.oem)})`}
          </span>
          <h3 class="text-xl font-black text-slate-900 dark:text-white mt-2">${escapeHtml(data.name || "FRITZ!Box")}</h3>
        </div>
        <div class="text-right text-xs font-mono text-slate-400">
          IP: ${escapeHtml(ip)}
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
        <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
          <span class="text-slate-400 block">${escapeHtml(t("liveOemLabel"))}</span>
          <span class="font-mono font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(data.oem)}</span>
        </div>
        <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
          <span class="text-slate-400 block">${escapeHtml(t("liveFritzOs"))}</span>
          <span class="font-mono font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(data.firmwareVersion || "-")}</span>
        </div>
        <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
          <span class="text-slate-400 block">${escapeHtml(t("liveHwRev"))}</span>
          <span class="font-mono font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(data.hardwareRevision || "-")}</span>
        </div>
        <div class="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
          <span class="text-slate-400 block">${escapeHtml(t("liveSerial"))}</span>
          <span class="font-mono font-bold text-slate-900 dark:text-white text-sm">${escapeHtml(data.serial || "-")}${serialExtra}</span>
        </div>
      </div>

      <p class="text-xs text-slate-600 dark:text-slate-400">
        Status: <strong>${escapeHtml(data.brandingLabel || data.oem)}</strong>.
        ${isRetail ? 'This device runs official AVM firmware without provider locks.' : 'This device is configured with provider branding / ISP settings.'}
      </p>
    </div>
  `;
}

// Parse pasted jason_boxinfo.xml or PowerShell .BoxInfo output
function parseBoxInfoText(rawText) {
  if (!rawText || !rawText.trim()) return null;
  const extract = (tag) => {
    const xmlMatch = rawText.match(new RegExp(`<[^>]*:?${tag}>\\s*([^<]*)\\s*</[^>]*:?${tag}>`, "i"));
    if (xmlMatch) return xmlMatch[1].trim();
    const psMatch = rawText.match(new RegExp(`^\\s*${tag}\\s*:\\s*(.+)$`, "im"));
    if (psMatch) return psMatch[1].trim();
    return "";
  };

  const oem = extract("OEM").toLowerCase();
  const name = extract("Name");
  const hw = extract("HW");
  const version = extract("Version");
  const serial = extract("Serial");

  if (!oem && !name && !serial) return null;

  const brandingMap = {
    avm: "Unbranded / Retail (Freie Handelsware)",
    "1und1": "1&1 Branded (HomeServer)",
    kdg: "Vodafone / Kabel Deutschland (Leihgerät)",
    otwo: "O2 Telefónica Branded",
    lgi: "Unitymedia / Liberty Global",
    avme: "International / A-CH Retail",
    ewe: "EWE TEL Branded"
  };

  return {
    name: name || "FRITZ!Box",
    hardwareRevision: hw,
    firmwareVersion: version,
    serial: serial,
    oem: oem || "unknown",
    brandingLabel: brandingMap[oem] || `Custom / ISP (${oem || "unknown"})`,
    isRetail: oem === "avm"
  };
}

function handlePastedBoxInfo() {
  const inputEl = document.getElementById("liveXmlInput");
  const resultDiv = document.getElementById("probeResult");
  const ip = document.getElementById("probeIp")?.value || "192.168.178.1";
  if (!inputEl || !resultDiv) return;
  const parsed = parseBoxInfoText(inputEl.value);
  if (parsed) {
    renderLiveProbeSuccess(parsed, ip, resultDiv);
  }
}

function renderLiveProbeError(errMsg, ip, container) {
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const psCmd = `(irm http://${ip}/jason_boxinfo.xml).BoxInfo`;
  const directUrl = `http://${ip}/jason_boxinfo.xml`;
  const httpsBox = isHttps ? `
    <div class="mt-3 p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-amber-200 dark:border-amber-800/70 space-y-3 text-xs text-slate-700 dark:text-slate-300">
      <p class="font-bold text-indigo-600 dark:text-indigo-400">🔒 ${escapeHtml(t("httpsNoticeTitle"))}</p>
      <p>${escapeHtml(t("httpsNoticeDesc"))}</p>
      <div class="flex flex-wrap gap-2">
        <a href="${escapeHtml(directUrl)}" target="_blank" rel="noopener noreferrer" class="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold inline-flex items-center gap-1.5 transition">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> ${escapeHtml(directUrl)}
        </a>
        <button type="button" onclick="copyTextWithFeedback('${escapeHtml(psCmd)}', this)" class="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-mono font-semibold transition">
          📋 ${escapeHtml(t("copyPsCmd"))}
        </button>
      </div>
      <div class="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
        <label for="liveXmlInput" class="block font-semibold text-slate-700 dark:text-slate-200">
          Or paste the XML / PowerShell output here to decode it:
        </label>
        <textarea id="liveXmlInput" rows="3" placeholder="<j:BoxInfo> ... <j:OEM>avm</j:OEM> ... or PowerShell .BoxInfo output" class="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 font-mono text-[11px] focus:ring-2 focus:ring-indigo-500 focus:outline-none"></textarea>
        <button type="button" onclick="handlePastedBoxInfo()" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition">
          ✅ Parse &amp; Check XML / Output
        </button>
      </div>
    </div>
  ` : "";

  container.innerHTML = `
    <div class="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-200 text-sm">
      <p class="font-semibold flex items-center gap-2">
        <span>⚠️</span> ${escapeHtml(t("liveFail"))} ${escapeHtml(ip)}
      </p>
      <p class="mt-1 text-xs text-amber-700 dark:text-amber-300">
        ${escapeHtml(errMsg)}
      </p>
      ${httpsBox}
      <div class="mt-3 pt-3 border-t border-amber-200 dark:border-amber-800 text-xs">
        <strong>${escapeHtml(t("fieldTip"))}</strong> ${escapeHtml(t("liveFailTip"))}
      </div>
    </div>
  `;
}

// Jump from catalog row directly into Universal Checker
function inspectFromCatalog(artNo) {
  const searchInput = document.getElementById("universalInput");
  switchToTab("tab-check");
  if (searchInput) {
    searchInput.value = artNo;
  }
  performCheck(artNo);
}

let currentDbStatusFilter = "all";

// Build Hardware Specs Pill Strip
function buildSpecsStrip(modelName) {
  const specs = (typeof MODEL_SPECS !== 'undefined' && MODEL_SPECS[modelName]) ? MODEL_SPECS[modelName] : null;
  if (!specs) return "";
  return `
    <div class="flex flex-wrap gap-1.5 text-[11px] font-medium">
      <span class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">📡 ${escapeHtml(specs.conn)}</span>
      <span class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">📶 ${escapeHtml(specs.wifi)}</span>
      <span class="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">🔌 ${escapeHtml(specs.ports)}</span>
      <span class="px-2 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300">⚡ PSU: ${escapeHtml(specs.psu)}</span>
    </div>
  `;
}

// Render Grouped Model Comparison Cards in Catalog
function renderDatabaseTable() {
  const grid = document.getElementById("dbCatalogGrid");
  const countEl = document.getElementById("dbCount");
  const searchInput = document.getElementById("dbSearchInput");
  const filterCategory = document.getElementById("dbCategoryFilter");
  if (!grid) return;

  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const cat = filterCategory ? filterCategory.value : "all";

  let cardsHtml = "";
  let modelCount = 0;
  let artCount = 0;

  FRITZBOX_DATABASE.forEach(item => {
    if (cat !== "all") {
      const cLower = item.category.toLowerCase();
      if (cat === "cable" && !cLower.includes("cable")) return;
      if (cat === "dsl" && !cLower.includes("dsl")) return;
      if (cat === "fiber" && !cLower.includes("fiber")) return;
      if (cat === "wan" && !cLower.includes("wan")) return;
      if (cat === "repeater" && !cLower.includes("repeater")) return;
      if (cat === "mobile" && !cLower.includes("mobile") && !cLower.includes("lte")) return;
    }

    const matchingArticles = item.articleNumbers.filter(art => {
      // Status filter
      if (currentDbStatusFilter === "retail" && art.status !== "retail") return false;
      if (currentDbStatusFilter === "danger" && art.risk !== "danger") return false;
      if (currentDbStatusFilter === "warning" && (art.status === "retail" || art.risk === "danger")) return false;

      // Text search filter (matches model name, article number, or provider)
      if (query) {
        const qCompact = query.replace(/\s/g, "");
        const matchModel = item.model.toLowerCase().includes(query);
        const matchArt = art.artNo.replace(/\s/g, "").includes(qCompact);
        const matchProv = (art.provider || "").toLowerCase().includes(query);
        return matchModel || matchArt || matchProv;
      }
      return true;
    });

    if (matchingArticles.length === 0) return;

    modelCount++;
    artCount += matchingArticles.length;

    const specsHtml = buildSpecsStrip(item.model);
    const eolBadge = item.eol
      ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 whitespace-nowrap">⏳ EOL</span>`
      : `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100/70 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 whitespace-nowrap">● FRITZ!OS</span>`;

    let variantsHtml = "";
    matchingArticles.forEach(art => {
      const isRetail = art.status === "retail";
      const badge = isRetail
        ? `<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 whitespace-nowrap shrink-0">✅ ${escapeHtml(t("badgeRetailShort"))}</span>`
        : (art.risk === "danger"
          ? `<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 whitespace-nowrap shrink-0">⛔ ${escapeHtml(t("badgeRentalShort"))}</span>`
          : `<span class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 whitespace-nowrap shrink-0">⚠️ ${escapeHtml(t("badgeBrandedShort"))}</span>`);

      const artDetails = currentLang === 'de' ? (art.details_de || art.details) : art.details;
      const rowBorder = isRetail
        ? "border-emerald-200/80 dark:border-emerald-900/60 hover:bg-emerald-50/60 dark:hover:bg-emerald-950/30"
        : (art.risk === "danger"
          ? "border-red-200/80 dark:border-red-900/60 hover:bg-red-50/50 dark:hover:bg-red-950/25"
          : "border-amber-200/80 dark:border-amber-900/60 hover:bg-amber-50/50 dark:hover:bg-amber-950/25");

      variantsHtml += `
        <button type="button" onclick="inspectFromCatalog('${escapeHtml(art.artNo)}')" class="w-full text-left rtl:text-right p-3 rounded-xl border ${rowBorder} bg-slate-50/60 dark:bg-slate-950/50 transition cursor-pointer group flex flex-col gap-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="font-mono font-extrabold text-sm text-indigo-600 dark:text-indigo-400 group-hover:underline">${escapeHtml(art.artNo)}</span>
              <span class="text-xs font-semibold text-slate-700 dark:text-slate-300">${escapeHtml(art.provider)}</span>
            </div>
            ${badge}
          </div>
          <p class="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">${escapeHtml(artDetails)}</p>
        </button>
      `;
    });

    cardsHtml += `
      <article class="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-5 flex flex-col gap-3.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <h3 class="text-base sm:text-lg font-black text-slate-900 dark:text-white">${escapeHtml(item.model)}</h3>
            <span class="text-xs text-slate-400 font-medium">${escapeHtml(item.category)}</span>
          </div>
          ${eolBadge}
        </div>
        ${specsHtml}
        <div class="space-y-2 pt-1">
          ${variantsHtml}
        </div>
      </article>
    `;
  });

  if (countEl) {
    countEl.textContent = `${modelCount} models • ${artCount} Art.-Nr.`;
  }

  if (!cardsHtml) {
    cardsHtml = `
      <div class="lg:col-span-2 p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400">
        ${escapeHtml(t("dbNoMatches"))}
      </div>
    `;
  }

  grid.innerHTML = cardsHtml;
}

// Utility: escape HTML
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Node.js module export support
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    normalizeArticleNumber,
    lookupArticleNumber,
    decodeSerialNumber,
    analyzeMacAddress,
    parseRawInput,
    runSmartCheck
  };
}
