/**
 * Comprehensive Database of AVM FRITZ!Box Hardware, Article Numbers & Branding
 */
const FRITZBOX_DATABASE = [
  // ==================== CABLE MODELS ====================
  {
    model: "FRITZ!Box 6670 Cable",
    category: "Cable (DOCSIS 3.1 / Wi-Fi 7)",
    description: "Modern DOCSIS 3.1 cable router with Wi-Fi 7 (2x2), Zigbee smart home, and 2.5 GbE port.",
    articleNumbers: [
      {
        artNo: "2000 3047",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official unbranded retail edition. Full Routerfreiheit compatibility on Vodafone, PŸUR, O2 Cable, etc.",
        details_de: "Offizielle deutsche freie Handelsversion. Volle Routerfreiheit bei Vodafone, PŸUR, O2 Kabel usw."
      },
      {
        artNo: "2000 3072",
        status: "branded",
        risk: "danger",
        label: "Vodafone / Provider Rental Box (Leihgerät)",
        label_de: "Vodafone / Provider Leihgerät (Gesperrt)",
        provider: "Vodafone / Cable ISP",
        oem: "kdg",
        color: "White / Red",
        details: "ISP-issued rental variant. Cable operators block activation on third-party customer lines.",
        details_de: "Vom Kabelanbieter ausgegebenes Leihgerät. Aktivierung an fremden Verträgen wird blockiert."
      }
    ],
    tips: "Verify Art.-Nr. 2000 3047 before buying used. Also ensure the seller had the CM-MAC deregistered from their old cable contract.",
    tips_de: "Vor dem Gebrauchtkauf unbedingt Art.-Nr. 2000 3047 prüfen und die CM-MAC-Abmeldung beim Vorbesitzer bestätigen lassen."
  },
  {
    model: "FRITZ!Box 6690 Cable",
    category: "Cable (DOCSIS 3.1)",
    description: "Flagship DOCSIS 3.1 cable router with Wi-Fi 6 (4x4) and 2.5 GbE port.",
    articleNumbers: [
      {
        artNo: "2000 2965",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "100% unbranded retail edition. Can be activated on any cable provider (Vodafone, PŸUR, NetCologne, etc.). Direct AVM firmware updates."
      },
      {
        artNo: "2000 2995",
        status: "retail",
        label: "International Retail (Free Market)",
        label_de: "Freie Handelsware (International)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition for unrestricted free market."
      },
      {
        artNo: "2000 2984",
        status: "branded",
        risk: "danger",
        label: "Provider Rental Box (Vodafone)",
        label_de: "Vodafone Leihgerät (Mietbox)",
        provider: "Vodafone / Provider Edition",
        oem: "kdg",
        color: "White / Red",
        details: "Rental unit issued by provider. Cable operators will generally REFUSE activation on a new contract. Firmware updates are controlled by the provider."
      },
      {
        artNo: "2000 3018",
        status: "branded",
        risk: "danger",
        label: "Provider Rental Device (O2 / Vodafone)",
        label_de: "Provider-Leihgerät (O2 / Vodafone)",
        provider: "Provider Leased Inventory",
        oem: "kdg / otwo",
        color: "White / Red",
        details: "ISP rental device. Blocked from independent activation on retail cable contracts."
      }
    ],
    tips: "CRITICAL: Do NOT buy used without verifying Art.-Nr. 2000 2965. Also demand that the seller provides proof of deregulation/removal from their old cable contract (CM-MAC de-registration)."
  },
  {
    model: "FRITZ!Box 6660 Cable",
    category: "Cable (DOCSIS 3.1)",
    description: "Popular DOCSIS 3.1 cable router with Wi-Fi 6 (2x2) and 2.5 GbE port.",
    articleNumbers: [
      {
        artNo: "2000 2910",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official unbranded German retail edition. Full 'Routerfreiheit' compatibility, receives updates directly from AVM.",
        details_de: "Offizielle deutsche freie Handelsversion. Volle Routerfreiheit, direkte Updates von AVM."
      },
      {
        artNo: "2000 2913",
        status: "branded",
        risk: "warning",
        label: "International / Provider Edition (PŸUR / Tele Columbus / Regional)",
        label_de: "Internationale / Provider-Edition (PŸUR / Tele Columbus / Ausland)",
        provider: "PŸUR (Tele Columbus) / International ISP",
        oem: "avme / provider",
        color: "White / Red",
        details: "International variant, widely distributed by German cable provider PŸUR (Tele Columbus) and European operators. WARNING: If this unit was an ISP rental box, Vodafone or PŸUR will refuse activation on another customer's line. Only safe if confirmed permanently released/de-registered by the previous carrier.",
        details_de: "Internationale Variante, sehr häufig von PŸUR (Tele Columbus) oder europäischen Anbietern ausgegeben. ACHTUNG: War das Gerät ein Mietrouter, verweigern Vodafone und PŸUR die Freischaltung an anderen Verträgen. Nur sicher, wenn die CM-MAC nachweislich freigegeben wurde."
      },
      {
        artNo: "2000 2984",
        status: "retail",
        label: "International Retail (Free Market)",
        label_de: "Freie Handelsware (International)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition for open European markets. Unrestricted.",
        details_de: "Internationale Handelsware für den freien europäischen Markt. Keine Provider-Sperren."
      },
      {
        artNo: "2000 2985",
        status: "retail",
        label: "International Retail Edition v2",
        label_de: "Freie Handelsware (International v2)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition. Unbranded and free router choice compliant.",
        details_de: "Internationale Handelsversion ohne Provider-Sperren."
      },
      {
        artNo: "2000 2932",
        status: "branded",
        risk: "danger",
        label: "Vodafone Rental Box (Leihgerät)",
        label_de: "Vodafone Leihgerät (Gesperrt)",
        provider: "Vodafone",
        oem: "kdg",
        color: "White / Red",
        details: "Provider rental box from Vodafone. Extreme risk of activation block! Vodafone blacklists this CM-MAC if it belongs to their rental inventory.",
        details_de: "Provider-Mietbox von Vodafone. Extremes Risiko einer Aktivierungssperre! Vodafone blockiert die CM-MAC."
      },
      {
        artNo: "2000 2933",
        status: "branded",
        risk: "danger",
        label: "O2 / Provider Rental Box",
        label_de: "O2 / Provider Leihgerät",
        provider: "O2 (Telefónica) / Vodafone West",
        oem: "otwo / kdg",
        color: "White / Red",
        details: "Provider-issued rental unit. Tied to ISP inventory and cannot be activated on standard retail customer lines.",
        details_de: "Vom Provider ausgegebenes Leihgerät. In der Regel für fremde Neuverträge gesperrt."
      }
    ],
    tips: "Only Art.-Nr. 2000 2910 (or 2000 2984) is guaranteed unbranded retail. For 2000 2913 (often PŸUR) or 2000 2932 (Vodafone), cable ISPs frequently block activation if the router was a rental.",
    tips_de: "Nur Art.-Nr. 2000 2910 (bzw. 2000 2984) ist garantiert freie Handelsware. Bei 2000 2913 (oft PŸUR) oder 2000 2932 (Vodafone) blockieren Kabelbetreiber häufig die Aktivierung!"
  },
  {
    model: "FRITZ!Box 6591 Cable",
    category: "Cable (DOCSIS 3.1)",
    description: "First-generation DOCSIS 3.1 router with Wi-Fi 5 and dual analog/ISDN telephony.",
    articleNumbers: [
      {
        artNo: "2000 2857",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official free retail model for the German market. Guaranteed activation rights under German 'Routerfreiheit' law."
      },
      {
        artNo: "2000 2844",
        status: "retail",
        label: "International Retail Edition",
        label_de: "Freie Handelsware (International)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition for European markets without provider locking."
      },
      {
        artNo: "2000 2827",
        status: "branded",
        risk: "danger",
        label: "Vodafone / Unitymedia Rental Box (Leihgerät)",
        label_de: "Vodafone / Unitymedia Leihgerät",
        provider: "Vodafone / Unitymedia",
        oem: "kdg / lgi",
        color: "White / Red",
        details: "Rental device from Unitymedia/Vodafone. Provider blocks activation for third-party contracts. Property of the provider, legal risk of handling unreturned rental equipment."
      },
      {
        artNo: "2000 2858",
        status: "branded",
        risk: "danger",
        label: "Vodafone Edition Rental Box (Leihgerät)",
        label_de: "Vodafone Leihgerät (Edition 2858)",
        provider: "Vodafone",
        oem: "kdg",
        color: "White / Red",
        details: "Vodafone-issued provider rental device. Strongly blocked from third-party activations."
      },
      {
        artNo: "2000 2828",
        status: "branded",
        risk: "danger",
        label: "Vodafone West / Provider Edition",
        label_de: "Vodafone West / Provider Edition",
        provider: "Vodafone West",
        oem: "kdg",
        color: "White / Red",
        details: "Provider device. Blocked from independent activation on retail cable contracts."
      }
    ],
    tips: "Frequently sold deceptively on eBay! Look specifically for 2000 2857. Anything with 2000 2827 or 2000 2858 is an ISP rental box."
  },
  {
    model: "FRITZ!Box 6590 Cable",
    category: "Cable (DOCSIS 3.0)",
    description: "DOCSIS 3.0 flagship with 32x8 channel bonding, Wi-Fi 5 (4x4) and ISDN S0.",
    articleNumbers: [
      {
        artNo: "2000 2781",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Free retail edition for German open market."
      },
      {
        artNo: "2000 2816",
        status: "branded",
        risk: "danger",
        label: "Provider-Edition (Unitymedia / Vodafone)",
        provider: "Vodafone / Unitymedia",
        oem: "kdg / lgi",
        color: "White / Red",
        details: "Provider edition. May have restricted firmware and activation issues."
      }
    ],
    tips: "Note that DOCSIS 3.0 is phased out for Gigabit tiers. If buying, ensure retail 2000 2781."
  },
  {
    model: "FRITZ!Box 6490 Cable",
    category: "Cable (DOCSIS 3.0)",
    description: "Most infamous used router trap on second-hand markets (DOCSIS 3.0, 24x8).",
    articleNumbers: [
      {
        artNo: "2000 2778",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "The ONLY official German retail version. Has DVB-C TV streaming enabled, free firmware updates from AVM, and activates on all networks."
      },
      {
        artNo: "2000 2657",
        status: "branded",
        risk: "danger",
        label: "Kabel Deutschland / Vodafone Leihgerät",
        provider: "Kabel Deutschland / Vodafone",
        oem: "kdg",
        color: "White / Red",
        details: "PROVIDER RENTAL DEVICE. DVB-C TV streaming deactivated by firmware, firmware updates locked to Vodafone network, cannot be activated on new contracts."
      },
      {
        artNo: "2000 2691",
        status: "branded",
        risk: "danger",
        label: "Unitymedia Leihgerät (Branded)",
        provider: "Unitymedia (Kabel BW / NRW / Hessen)",
        oem: "lgi",
        color: "White / Red",
        details: "PROVIDER RENTAL DEVICE. Locked firmware, blocked from retail activation."
      },
      {
        artNo: "2000 2756",
        status: "retail",
        label: "Internationale Handelsware",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International version without German provider branding, but may lack German DVB-C channel lists."
      }
    ],
    tips: "WARNING: Over 80% of cheap 6490s sold on eBay/Kleinanzeigen are 2000 2657 or 2000 2691 (e-waste paperweights)! ONLY 2000 2778 is genuine retail."
  },
  {
    model: "FRITZ!Box 6430 Cable",
    category: "Cable (DOCSIS 3.0)",
    description: "Entry-level DOCSIS 3.0 cable router (16x4).",
    articleNumbers: [
      {
        artNo: "2000 2779",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Free retail version."
      }
    ]
  },
  {
    model: "FRITZ!Box 6360 / 6340 / 6320 Cable",
    category: "Cable (Legacy DOCSIS 3.0)",
    eol: true,
    description: "Legacy pre-Routerfreiheit cable routers.",
    articleNumbers: [
      {
        artNo: "2000 2486",
        status: "branded",
        risk: "danger",
        label: "Provider Leihgerät (Legacy)",
        provider: "Kabel Deutschland / Unitymedia",
        oem: "kdg",
        color: "White / Red",
        details: "Manufactured BEFORE router freedom (August 2016). Cannot be activated on ANY German cable network today."
      }
    ],
    tips: "DO NOT BUY: These legacy cable boxes cannot be activated anywhere in Germany."
  },

  // ==================== DSL MODELS ====================
  {
    model: "FRITZ!Box 7690",
    category: "DSL (Wi-Fi 7)",
    description: "Next-gen DSL router with Wi-Fi 7, Zigbee, dual 2.5 GbE ports.",
    articleNumbers: [
      {
        artNo: "2000 3042",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official German retail version. Completely unbranded."
      },
      {
        artNo: "2000 3051",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer / Provider Edition",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 branded edition. Fully functional on all DSL lines (Telekom, Vodafone, etc.), but comes in black housing with 1&1 start wizards."
      }
    ],
    tips: "DSL provider brandings like 1&1 do NOT block activation on other DSL providers, unlike Cable routers. However, they may boot with 1&1 branding."
  },
  {
    model: "FRITZ!Box 7590 AX",
    category: "DSL (Wi-Fi 6)",
    description: "High-end Supervectoring 35b VDSL router with Wi-Fi 6.",
    articleNumbers: [
      {
        artNo: "2000 2929",
        status: "retail",
        label: "Freie Handelsware v1 (mit ISDN S0)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "First revision of retail 7590 AX with ISDN S0 bus."
      },
      {
        artNo: "2000 2998",
        status: "retail",
        label: "Freie Handelsware v2 (ohne ISDN S0)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Second revision of retail 7590 AX (AVM removed ISDN S0 internally)."
      },
      {
        artNo: "2000 2935",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer Speed+ (Branded)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "Black 1&1 edition. Fully functional on all DSL lines. Receives official AVM firmware updates directly."
      },
      {
        artNo: "2000 2977",
        status: "retail",
        label: "International / A-CH Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International multilingual edition with Annex A & B support."
      },
      {
        artNo: "2000 2999",
        status: "retail",
        label: "International v2 Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International retail revision 2."
      }
    ],
    tips: "If you need an ISDN internal telephone system (S0), check whether it is Art. 2000 2929 (v1 with S0) or 2000 2998 (v2 without S0)."
  },
  {
    model: "FRITZ!Box 7590",
    category: "DSL (Wi-Fi 5)",
    description: "Long-standing all-round VDSL 35b bestseller with dual band Wi-Fi 5 & ISDN.",
    articleNumbers: [
      {
        artNo: "2000 2784",
        status: "retail",
        label: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Standard German retail edition. Unbranded, full features."
      },
      {
        artNo: "2000 2808",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer+ / Business Edition",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 branded edition in black casing. Works on any DSL line without issues."
      },
      {
        artNo: "2000 2826",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer Speed+ (UI)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 edition. Works on Telekom, Vodafone DSL, O2 DSL, etc."
      },
      {
        artNo: "2000 2804",
        status: "retail",
        label: "International / A-CH Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International multi-language version (Austria / Switzerland / EU)."
      }
    ],
    tips: "Buyer note for 7590: Models built before 2020 sometimes suffer from 2.4 GHz Wi-Fi chip voltage regulator degradation. Check the serial number to find manufacturing year!"
  },
  {
    model: "FRITZ!Box 7530 AX",
    category: "DSL (Wi-Fi 6)",
    description: "Compact Supervectoring VDSL router with Wi-Fi 6.",
    articleNumbers: [
      {
        artNo: "2000 2930",
        status: "retail",
        label: "Freie Handelsware (Retail v1)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "German retail edition. Fully unbranded."
      },
      {
        artNo: "2000 2944",
        status: "retail",
        label: "Freie Handelsware (Retail v2)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Retail revision 2."
      },
      {
        artNo: "2000 2946",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer (Branded)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 branded in black. Works normally on all DSL lines."
      },
      {
        artNo: "2000 2945",
        status: "retail",
        label: "International / A-CH Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International edition."
      }
    ]
  },
  {
    model: "FRITZ!Box 7530",
    category: "DSL (Wi-Fi 5)",
    description: "Energy-efficient Supervectoring VDSL router with Wi-Fi 5.",
    articleNumbers: [
      {
        artNo: "2000 2839",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "German retail edition."
      },
      {
        artNo: "2000 2840",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black housing edition. Usable across all DSL carriers."
      },
      {
        artNo: "2000 2841",
        status: "retail",
        label: "Retail Edition v2",
        provider: "AVM Retail",
        oem: "avm",
        color: "White / Red",
        details: "Retail version."
      },
      {
        artNo: "2000 2842",
        status: "retail",
        label: "International / A-CH Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International edition."
      }
    ]
  },
  {
    model: "FRITZ!Box 7520",
    category: "DSL (Wi-Fi 5)",
    description: "1&1 EXCLUSIVE OEM hardware. AVM never sold this as a retail model!",
    articleNumbers: [
      {
        artNo: "2000 2883",
        status: "branded",
        risk: "warning",
        label: "1&1 Exklusivmodell (Black)",
        provider: "1&1 (Only!)",
        oem: "1und1",
        color: "Black",
        details: "Built exclusively for 1&1. Hardware is nearly identical to 7530, but firmware limits ports 3 & 4 to 100 Mbps FastEthernet and USB to 2.0. Can be flashed to 7530 firmware via EVA bootloader mod!"
      }
    ],
    tips: "Great bargain on second-hand markets! Even though it is 1&1 branded, it works on Telekom, Vodafone DSL, etc. Enthusiasts often flash 7530 firmware onto it to unlock all 4 Gigabit ports."
  },
  {
    model: "FRITZ!Box 7510",
    category: "DSL (Wi-Fi 6 single-band)",
    description: "Entry-level Supervectoring VDSL with 2.4 GHz Wi-Fi 6.",
    articleNumbers: [
      {
        artNo: "2000 2980",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official German retail model."
      },
      {
        artNo: "2000 2981",
        status: "branded",
        risk: "warning",
        label: "1&1 Edition",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition."
      }
    ]
  },
  {
    model: "FRITZ!Box 7490",
    category: "DSL (Wi-Fi 5 / Vectoring)",
    description: "Legendary long-life VDSL router (Vectoring 100 Mbps, dual band AC, ISDN S0).",
    articleNumbers: [
      {
        artNo: "2000 2584",
        status: "retail",
        label: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official retail edition for Germany."
      },
      {
        artNo: "2000 2585",
        status: "retail",
        label: "Retail Edition v2",
        provider: "AVM Retail",
        oem: "avm",
        color: "White / Red",
        details: "Retail packaging."
      },
      {
        artNo: "2000 2586",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer 50.000+ (Black)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition. Fully functional on all DSL connections."
      },
      {
        artNo: "2000 2623",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer (UI)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition."
      },
      {
        artNo: "2000 2646",
        status: "branded",
        risk: "warning",
        label: "1&1 Business Edition",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 business variant."
      },
      {
        artNo: "2000 2622",
        status: "branded",
        risk: "warning",
        label: "EWE Edition",
        provider: "EWE TEL",
        oem: "ewe",
        color: "White / Red",
        details: "EWE provider edition with preconfigured TR-069 settings."
      },
      {
        artNo: "2000 2587",
        status: "retail",
        label: "International Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International edition (English, French, Italian, Spanish, etc.)."
      },
      {
        artNo: "2000 2588",
        status: "retail",
        label: "A/CH Edition (Austria / Switzerland)",
        provider: "AVM A/CH",
        oem: "avme",
        color: "White / Red",
        details: "Austrian / Swiss edition with Annex A support."
      }
    ]
  },
  {
    model: "FRITZ!Box 7362 SL",
    category: "DSL (Wi-Fi 4)",
    eol: true,
    description: "1&1 EXCLUSIVE OEM router. Never sold as unbranded retail!",
    articleNumbers: [
      {
        artNo: "2000 2603",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer (Black)",
        provider: "1&1 (Only!)",
        oem: "1und1",
        color: "Black",
        details: "Custom-made for 1&1. SL model (no analog landline, VoIP only). Works on all DSL providers."
      },
      {
        artNo: "2000 2611",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer v2",
        provider: "1&1 (Only!)",
        oem: "1und1",
        color: "Black",
        details: "1&1 edition."
      }
    ]
  },
  {
    model: "FRITZ!Box 7430",
    category: "DSL (Wi-Fi 4)",
    description: "Compact Vectoring VDSL with VoIP telephony.",
    articleNumbers: [
      {
        artNo: "2000 2732",
        status: "retail",
        label: "Freie Handelsware",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Standard German retail edition."
      },
      {
        artNo: "2000 2734",
        status: "branded",
        risk: "warning",
        label: "1&1 Edition",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 branded."
      }
    ]
  },
  {
    model: "FRITZ!Box 7390",
    category: "DSL (Legacy)",
    eol: true,
    description: "Classic VDSL/ADSL2+ router with Gigabit & ISDN S0.",
    articleNumbers: [
      {
        artNo: "2000 2448",
        status: "retail",
        label: "Freie Handelsware",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "German retail edition."
      },
      {
        artNo: "2000 2449",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer 50.000",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition."
      },
      {
        artNo: "2000 2484",
        status: "branded",
        risk: "warning",
        label: "1&1 Edition v2",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition."
      },
      {
        artNo: "2000 2450",
        status: "retail",
        label: "International Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International edition."
      }
    ]
  },

  // ==================== FIBER MODELS ====================
  {
    model: "FRITZ!Box 5590 Fiber",
    category: "Fiber (AON / GPON / XGS-PON)",
    description: "Flagship fiber router with Wi-Fi 6 (4x4), SFP slot and 2.5 GbE port.",
    articleNumbers: [
      {
        artNo: "2000 2981",
        status: "retail",
        label: "Freie Handelsware (AON / GPON Set)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Standard German retail version. Includes FRITZ!SFP AON & GPON modules. Completely unbranded."
      },
      {
        artNo: "2000 3004",
        status: "retail",
        label: "Freie Handelsware (AON Edition)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Retail version with AON module."
      },
      {
        artNo: "2000 3005",
        status: "retail",
        label: "Freie Handelsware (GPON Edition)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Retail version with GPON module."
      },
      {
        artNo: "2000 3020",
        status: "branded",
        risk: "warning",
        label: "Provider Edition",
        provider: "Fiber ISP (e.g. Deutsche Telekom / Regional)",
        oem: "avm / provider",
        color: "White / Red",
        details: "Provider-distributed unit. Note: Fiber routers require PON Modem ID registration (Modem-ID / Serial Number) with your fiber carrier."
      }
    ],
    tips: "When buying used Fiber boxes, verify whether the required SFP module (AON vs GPON vs XGS-PON) is included! You will also need the Modem-ID printed on the label to register it with Telekom, Deutsche Glasfaser, etc."
  },
  {
    model: "FRITZ!Box 5530 Fiber",
    category: "Fiber (AON / GPON)",
    description: "Compact fiber router with Wi-Fi 6 (2x2), 2.5 GbE port and SFP cage.",
    articleNumbers: [
      {
        artNo: "2000 2936",
        status: "retail",
        label: "Freie Handelsware (AON / GPON)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "German retail version with AON and GPON SFP modules included."
      },
      {
        artNo: "2000 2937",
        status: "retail",
        label: "Freie Handelsware (AON Edition)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Retail AON version."
      },
      {
        artNo: "2000 2949",
        status: "branded",
        risk: "warning",
        label: "1&1 / Provider Edition",
        provider: "1&1 / Provider",
        oem: "1und1",
        color: "White / Black",
        details: "Provider unit."
      }
    ]
  },
  {
    model: "FRITZ!Box 5491 / 5490 Fiber",
    category: "Fiber (Legacy)",
    description: "First-generation direct fiber FRITZ!Box routers (5490=AON, 5491=GPON).",
    articleNumbers: [
      {
        artNo: "2000 2750",
        status: "retail",
        label: "FRITZ!Box 5490 Retail (AON)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Active Optical Network (AON) retail model."
      },
      {
        artNo: "2000 2844",
        status: "retail",
        label: "FRITZ!Box 5491 Retail (GPON)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Gigabit Passive Optical Network (GPON) retail model."
      }
    ]
  },

  // ==================== LTE / 5G MODELS ====================
  {
    model: "FRITZ!Box 6850 5G",
    category: "Mobile (5G / LTE)",
    description: "5G & 4G cellular router with SIM slot, external antenna ports and Wi-Fi 5.",
    articleNumbers: [
      {
        artNo: "2000 2927",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official unbranded retail version. SIM-lock free for all carriers."
      }
    ]
  },
  {
    model: "FRITZ!Box 6850 LTE",
    category: "Mobile (LTE Cat 4)",
    description: "4G LTE router with SIM slot and telephony.",
    articleNumbers: [
      {
        artNo: "2000 2925",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official German retail model, works with all SIM cards."
      }
    ]
  },
  {
    model: "FRITZ!Box 6890 LTE",
    category: "Hybrid (DSL + LTE)",
    description: "Hybrid router combining Supervectoring VDSL 35b and LTE Cat 6 fallback.",
    articleNumbers: [
      {
        artNo: "2000 2818",
        status: "retail",
        label: "Freie Handelsware (Retail)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "German retail edition. Supports parallel DSL + LTE bonding or failover."
      },
      {
        artNo: "2000 2843",
        status: "retail",
        label: "International Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International version."
      }
    ]
  },
  {
    model: "FRITZ!Box 6820 LTE",
    category: "Mobile (Compact LTE)",
    description: "Compact portable LTE router.",
    articleNumbers: [
      {
        artNo: "2000 2739",
        status: "retail",
        label: "Freie Handelsware v1 (Cat 4)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Revision 1 retail."
      },
      {
        artNo: "2000 2879",
        status: "retail",
        label: "Freie Handelsware v2 (Cat 6)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Revision 2 retail."
      },
      {
        artNo: "2000 2942",
        status: "retail",
        label: "Freie Handelsware v3",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Revision 3 retail."
      }
    ]
  },

  // ==================== ADDITIONAL DSL MODELS ====================
  {
    model: "FRITZ!Box 7580",
    category: "DSL (Wi-Fi 5 / Vectoring)",
    description: "Upright VDSL Vectoring router with 4x4 MU-MIMO Wi-Fi 5 and ISDN S0.",
    articleNumbers: [
      {
        artNo: "2000 2761",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official German retail version. Completely unbranded."
      },
      {
        artNo: "2000 2765",
        status: "branded",
        risk: "warning",
        label: "1&1 BusinessServer / HomeServer",
        label_de: "1&1 BusinessServer / HomeServer",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 black edition. Works on all German DSL lines (Telekom, Vodafone, O2, 1&1)."
      }
    ]
  },
  {
    model: "FRITZ!Box 7560",
    category: "DSL (Wi-Fi 5 / Vectoring)",
    description: "Compact VDSL Vectoring router (up to 100 Mbps) with Wi-Fi 5.",
    articleNumbers: [
      {
        artNo: "2000 2775",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official German retail edition."
      },
      {
        artNo: "2000 2752",
        status: "branded",
        risk: "warning",
        label: "1&1 HomeServer (Branded)",
        label_de: "1&1 HomeServer (Gebrandet)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 edition. Fully usable on all DSL providers."
      }
    ]
  },
  {
    model: "FRITZ!Box 7412",
    category: "DSL (Legacy Wi-Fi 4)",
    eol: true,
    description: "1&1 EXCLUSIVE compact VDSL/ADSL router (1x LAN, 2.4 GHz Wi-Fi). Never sold at retail!",
    articleNumbers: [
      {
        artNo: "2000 2698",
        status: "branded",
        risk: "warning",
        label: "1&1 DSL-Modem (Exklusivmodell)",
        label_de: "1&1 DSL-Modem (Exklusivmodell)",
        provider: "1&1 (Only!)",
        oem: "1und1",
        color: "Black",
        details: "Built exclusively for 1&1. Works on any DSL line, though it only has one 100 Mbps LAN port. Note: Wi-Fi was disabled on some 1&1 'pure modem' firmware builds until updated."
      },
      {
        artNo: "2000 2759",
        status: "branded",
        risk: "warning",
        label: "1&1 DSL-Modem v2",
        label_de: "1&1 DSL-Modem v2",
        provider: "1&1 (Only!)",
        oem: "1und1",
        color: "Black",
        details: "Second hardware batch for 1&1. Works on all DSL lines."
      }
    ],
    tips: "Often sold very cheaply for €10–15. Works on Telekom/O2/Vodafone DSL, but only supports up to 100 Mbps Vectoring (no Supervectoring 250)."
  },

  // ==================== FIBER + DSL FLAGSHIP ====================
  {
    model: "FRITZ!Box 5690 Pro",
    category: "Fiber & DSL (Wi-Fi 7 Combo)",
    description: "Flagship tri-band Wi-Fi 7 router with built-in Fiber (AON/GPON) AND Supervectoring DSL + Zigbee.",
    articleNumbers: [
      {
        artNo: "2000 3043",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official unbranded retail flagship. Includes AON and GPON SFP modules plus DSL modem."
      }
    ],
    tips: "Verify that both AON and GPON SFP modules are included in the box when buying secondhand!"
  },

  // ==================== WAN / MESH ROUTERS (NO MODEM) ====================
  {
    model: "FRITZ!Box 4060",
    category: "WAN / Mesh Router (No Modem)",
    description: "Tri-band Wi-Fi 6 WAN router with 2.5 GbE WAN port (for external ONT/Fiber/Cable modems).",
    articleNumbers: [
      {
        artNo: "2000 2931",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Pure WAN router with no built-in DSL/Cable modem — NEVER ISP-locked at the network level!"
      }
    ],
    tips: "Because the 4060 has no cable or DSL modem, it cannot have an ISP modem activation lock. Great choice behind a fiber ONT!"
  },
  {
    model: "FRITZ!Box 4040",
    category: "WAN / Mesh Router (No Modem)",
    description: "Compact Gigabit Wi-Fi 5 WAN router for external modems or Mesh AP mode.",
    articleNumbers: [
      {
        artNo: "2000 2763",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Pure WAN router with no built-in modem. Works with any ISP modem or fiber ONT."
      }
    ]
  },

  // ==================== FRITZ!REPEATER (MESH) ====================
  {
    model: "FRITZ!Repeater 6000",
    category: "Repeater (Wi-Fi 6 Tri-Band Mesh)",
    description: "Flagship tri-band Wi-Fi 6 Mesh repeater with 2.5 GbE + 1 GbE LAN ports.",
    articleNumbers: [
      {
        artNo: "2000 2908",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater. Works with any FRITZ!Box or third-party router."
      },
      {
        artNo: "2000 2953",
        status: "retail",
        label: "International Retail",
        label_de: "Freie Handelsware (International)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition."
      }
    ],
    tips: "FRITZ!Repeaters do not have modems and are NEVER activation-locked by ISPs."
  },
  {
    model: "FRITZ!Repeater 3000 AX",
    category: "Repeater (Wi-Fi 6 Tri-Band Mesh)",
    description: "Tri-band Wi-Fi 6 Mesh repeater with 2x Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2988",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      },
      {
        artNo: "2000 2991",
        status: "retail",
        label: "International Retail",
        label_de: "Freie Handelsware (International)",
        provider: "AVM International Retail",
        oem: "avme",
        color: "White / Red",
        details: "International retail edition."
      }
    ]
  },
  {
    model: "FRITZ!Repeater 2400",
    category: "Repeater (Wi-Fi 5 Dual-Band Mesh)",
    description: "Wall-plug Wi-Fi 5 Mesh repeater (4x4) with Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2887",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      },
      {
        artNo: "2000 2855",
        status: "retail",
        label: "Retail / Twin-Pack Variant",
        label_de: "Freie Handelsware (Variante)",
        provider: "AVM Retail",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      }
    ]
  },
  {
    model: "FRITZ!Repeater 1200 AX",
    category: "Repeater (Wi-Fi 6 Dual-Band Mesh)",
    description: "Compact wall-plug Wi-Fi 6 Mesh repeater with Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2974",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      }
    ]
  },
  {
    model: "FRITZ!Repeater 3000",
    category: "Repeater (Wi-Fi 5 Tri-Band Mesh)",
    description: "Tri-band Wi-Fi 5 Mesh repeater with 2x Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2856",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater. Works with any router."
      }
    ]
  },
  {
    model: "FRITZ!Repeater 1200",
    category: "Repeater (Wi-Fi 5 Dual-Band Mesh)",
    description: "Compact wall-plug Wi-Fi 5 Mesh repeater with Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2854",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      }
    ]
  },
  {
    model: "FRITZ!Repeater 600",
    category: "Repeater (Wi-Fi 4 Compact Mesh)",
    description: "Ultra-compact 2.4 GHz Mesh repeater (no LAN port).",
    articleNumbers: [
      {
        artNo: "2000 2853",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail Mesh repeater."
      }
    ]
  },
  {
    model: "FRITZ!WLAN Repeater 1750E",
    category: "Repeater (Legacy Wi-Fi 5)",
    eol: true,
    description: "Classic dual-band Wi-Fi 5 repeater with Gigabit LAN.",
    articleNumbers: [
      {
        artNo: "2000 2686",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail repeater (End-of-Life for feature updates)."
      }
    ]
  },
  {
    model: "FRITZ!Box 5690 XGS",
    category: "Fiber (XGS-PON / Wi-Fi 7)",
    description: "10-Gigabit XGS-PON fiber flagship router with Wi-Fi 7 and 10 GbE WAN/LAN.",
    articleNumbers: [
      {
        artNo: "2000 3105",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Official unbranded XGS-PON retail edition."
      },
      {
        artNo: "2000 3164",
        status: "branded",
        risk: "warning",
        label: "Provider Edition (Fiber ISP)",
        label_de: "Provider-Edition (Glasfaser-Anbieter)",
        provider: "Fiber ISP",
        oem: "provider",
        color: "White / Red",
        details: "Provider-distributed XGS-PON variant. Confirm Modem-ID compatibility with your fiber carrier."
      }
    ]
  },
  {
    model: "FRITZ!Box 4690",
    category: "WAN / Mesh Router (Wi-Fi 7, No Modem)",
    description: "Next-gen Wi-Fi 7 WAN router with 10 GbE WAN + 10 GbE LAN + 3x 2.5 GbE (no built-in modem).",
    articleNumbers: [
      {
        artNo: "2000 3082",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Pure WAN router — NEVER ISP-locked. Ideal behind a fiber ONT or cable modem."
      }
    ]
  },
  {
    model: "FRITZ!Box 4050",
    category: "WAN / Mesh Router (Wi-Fi 6, No Modem)",
    description: "Compact Wi-Fi 6 WAN router with DECT telephony (no built-in DSL/cable modem).",
    articleNumbers: [
      {
        artNo: "2000 3052",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Pure WAN router — NEVER ISP-locked. Works behind any external modem or ONT."
      }
    ]
  },
  {
    model: "FRITZ!Box 6860 5G",
    category: "Mobile (5G / Wi-Fi 6 Outdoor & Indoor)",
    description: "5G & LTE cellular router with Wi-Fi 6, PoE power, and weatherproof outdoor mounting option.",
    articleNumbers: [
      {
        artNo: "2000 3048",
        status: "retail",
        label: "German Retail / Free Market (Freie Handelsware)",
        label_de: "Freie Handelsware (Retail Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White",
        details: "Official unbranded retail 5G router. SIM-lock free."
      },
      {
        artNo: "2000 3182",
        status: "retail",
        label: "Retail Edition v2",
        label_de: "Freie Handelsware v2",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White",
        details: "Updated retail hardware batch. SIM-lock free."
      }
    ]
  },
  {
    model: "FRITZ!Box 3490",
    category: "DSL (Legacy Wi-Fi 5)",
    eol: true,
    description: "VDSL Vectoring router without telephony/DECT (data-only).",
    articleNumbers: [
      {
        artNo: "2000 2680",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail edition (End-of-Life for new FRITZ!OS updates)."
      }
    ]
  },
  {
    model: "FRITZ!Box 7360",
    category: "DSL (Legacy Wi-Fi 4)",
    eol: true,
    description: "Legacy VDSL/ADSL2+ router with DECT.",
    articleNumbers: [
      {
        artNo: "2000 2522",
        status: "retail",
        label: "German Retail v2 (Freie Handelsware)",
        label_de: "Freie Handelsware v2",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail edition (End-of-Life)."
      }
    ]
  },
  {
    model: "FRITZ!Box 7330",
    category: "DSL (Legacy ADSL2+)",
    eol: true,
    description: "Legacy ADSL2+ router (no VDSL support).",
    articleNumbers: [
      {
        artNo: "2000 2510",
        status: "retail",
        label: "German Retail (Freie Handelsware)",
        label_de: "Freie Handelsware (Deutschland)",
        provider: "None (AVM Retail)",
        oem: "avm",
        color: "White / Red",
        details: "Unbranded retail edition (ADSL2+ only, End-of-Life)."
      },
      {
        artNo: "2000 2545",
        status: "retail",
        label: "International Edition (Annex A/B)",
        label_de: "Internationale Edition",
        provider: "AVM International",
        oem: "avme",
        color: "White / Red",
        details: "International ADSL2+ edition."
      },
      {
        artNo: "2000 2537",
        status: "branded",
        risk: "warning",
        label: "1&1 Surf & Phone (7330 SL)",
        label_de: "1&1 Edition (7330 SL)",
        provider: "1&1",
        oem: "1und1",
        color: "Black",
        details: "1&1 SL variant (VoIP only, ADSL2+ only, End-of-Life)."
      }
    ]
  }
];

/**
 * AVM Organizationally Unique Identifiers (OUIs)
 */
const AVM_OUIS = [
  { prefix: "00:04:0E", vendor: "AVM GmbH", note: "Primary AVM identifier (used on almost all FRITZ!Boxes)" },
  { prefix: "00:1F:3F", vendor: "AVM GmbH", note: "Standard AVM allocation" },
  { prefix: "24:65:11", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "34:31:C4", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "34:81:C4", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "38:10:D5", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "44:4E:6D", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "5C:49:79", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "74:42:7F", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "9C:C7:A6", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "BC:05:43", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "C8:0E:14", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "DC:39:6F", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "E0:28:6D", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" },
  { prefix: "F0:B0:14", vendor: "AVM GmbH", note: "Modern FRITZ!Box models" }
];

/**
 * DIN EN 60062 Year Letter Mapping
 */
const PRODUCTION_YEAR_MAP = {
  // Pre-2010 legacy
  "U": 2006, "V": 2007, "W": 2008, "X": 2009,
  // 2010 - 2025 standard sequence (letters G, I, O, Q, Y, Z excluded by DIN standard)
  "A": 2010, "B": 2011, "C": 2012, "D": 2013, "E": 2014,
  "F": 2015, "H": 2016, "J": 2017, "K": 2018, "L": 2019,
  "M": 2020, "N": 2021, "P": 2022, "R": 2023, "S": 2024,
  "T": 2025,
  // 2026+ rolling sequence continuation
  "U": 2026, "V": 2027, "W": 2028, "X": 2029
};

const DAY_NAMES = [
  "", "Montag (Monday)", "Dienstag (Tuesday)", "Mittwoch (Wednesday)",
  "Donnerstag (Thursday)", "Freitag (Friday)", "Samstag (Saturday)", "Sonntag (Sunday)"
];


/**
 * Real-World Hardware Specs & PSU Requirements (Buyer Reference)
 */
const MODEL_SPECS = {
  "FRITZ!Box 6670 Cable": { conn: "DOCSIS 3.1 (2x2 OFDM)", wifi: "Wi-Fi 7 (2x2, 3.6 Gbps)", ports: "1x 2.5GbE + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, Zigbee, DVB-C" },
  "FRITZ!Box 6690 Cable": { conn: "DOCSIS 3.1 (2x2 OFDM)", wifi: "Wi-Fi 6 (4x4, 6 Gbps)", ports: "1x 2.5GbE + 3x 1GbE", psu: "12V / 3.5A", extras: "DECT, 2x USB 3.0, DVB-C" },
  "FRITZ!Box 6660 Cable": { conn: "DOCSIS 3.1 (2x2 OFDM)", wifi: "Wi-Fi 6 (2x2, 3 Gbps)", ports: "1x 2.5GbE + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, 1x USB 2.0, DVB-C" },
  "FRITZ!Box 6591 Cable": { conn: "DOCSIS 3.1 (2x2 OFDM)", wifi: "Wi-Fi 5 (4x4, 2.5 Gbps)", ports: "4x 1GbE", psu: "12V / 3.5A", extras: "DECT, ISDN S0, 2x USB 3.0" },
  "FRITZ!Box 6590 Cable": { conn: "DOCSIS 3.0 (32x8)", wifi: "Wi-Fi 5 (4x4, 2.5 Gbps)", ports: "4x 1GbE", psu: "12V / 3.5A", extras: "DECT, ISDN S0, 2x USB 2.0" },
  "FRITZ!Box 6490 Cable": { conn: "DOCSIS 3.0 (24x8)", wifi: "Wi-Fi 5 (3x3, 1.75 Gbps)", ports: "4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0, DVB-C (Retail)" },
  "FRITZ!Box 6430 Cable": { conn: "DOCSIS 3.0 (16x4)", wifi: "Wi-Fi 4 (450 Mbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "DECT, 2x USB 2.0" },
  "FRITZ!Box 6360 / 6340 / 6320 Cable": { conn: "DOCSIS 3.0 (4x4)", wifi: "Wi-Fi 4 (300 Mbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "Legacy (Pre-2016)" },
  "FRITZ!Box 7690": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 7 (4x4, 7.2 Gbps)", ports: "2x 2.5GbE + 2x 1GbE", psu: "12V / 2.5A", extras: "DECT, Zigbee, 1x USB 2.0" },
  "FRITZ!Box 7590 AX": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 6 (4x4, 3.6 Gbps)", ports: "1x WAN + 4x 1GbE", psu: "12V / 3.5A", extras: "DECT, 2x USB 3.0, S0 (v1 only)" },
  "FRITZ!Box 7590": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 5 (4x4, 2.5 Gbps)", ports: "1x WAN + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0, 2x USB 3.0" },
  "FRITZ!Box 7580": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 5 (4x4, 2.5 Gbps)", ports: "1x WAN + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0, 2x USB 3.0" },
  "FRITZ!Box 7560": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 5 (2x2, 1.3 Gbps)", ports: "4x 1GbE", psu: "12V / 1.8A", extras: "DECT, 1x USB 2.0" },
  "FRITZ!Box 7530 AX": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 6 (2x3, 2.4 Gbps)", ports: "4x 1GbE", psu: "12V / 1.5A", extras: "DECT, 1x USB 2.0" },
  "FRITZ!Box 7530": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "4x 1GbE", psu: "12V / 1.5A", extras: "DECT, 1x USB 3.0" },
  "FRITZ!Box 7520": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "2x 1GbE + 2x 100M", psu: "12V / 1.5A", extras: "DECT, 1x USB 2.0 (1&1 OEM)" },
  "FRITZ!Box 7510": { conn: "VDSL Supervectoring 35b (300 Mbps)", wifi: "Wi-Fi 6 (2.4 GHz, 600 Mbps)", ports: "4x 1GbE", psu: "12V / 1.5A", extras: "DECT, 1x USB 2.0" },
  "FRITZ!Box 7490": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 5 (3x3, 1.75 Gbps)", ports: "4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0, 2x USB 3.0" },
  "FRITZ!Box 7430": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 4 (2.4 GHz, 450 Mbps)", ports: "4x 100M", psu: "12V / 1.4A", extras: "DECT, 1x USB 2.0" },
  "FRITZ!Box 7412": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 4 (2.4 GHz, 300 Mbps)", ports: "1x 100M", psu: "12V / 1.4A", extras: "DECT, 1&1 OEM" },
  "FRITZ!Box 7390": { conn: "VDSL2 (50 Mbps)", wifi: "Wi-Fi 4 (300 Mbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "DECT, ISDN S0 (EOL)" },
  "FRITZ!Box 7362 SL": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 4 (2.4 GHz, 450 Mbps)", ports: "2x 1GbE + 2x 100M", psu: "12V / 1.4A", extras: "DECT, 2x USB 2.0 (EOL)" },
  "FRITZ!Box 7360": { conn: "VDSL2 (50–100 Mbps)", wifi: "Wi-Fi 4 (300 Mbps)", ports: "2x 1GbE + 2x 100M", psu: "12V / 1.4A", extras: "DECT (EOL)" },
  "FRITZ!Box 7330": { conn: "ADSL2+ (24 Mbps)", wifi: "Wi-Fi 4 (300 Mbps)", ports: "1x 1GbE + 1x 100M", psu: "12V / 1.4A", extras: "DECT (EOL)" },
  "FRITZ!Box 3490": { conn: "VDSL Vectoring (100 Mbps)", wifi: "Wi-Fi 5 (3x3, 1.75 Gbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "No DECT/Phone (EOL)" },
  "FRITZ!Box 5690 Pro": { conn: "Fiber (AON/GPON) + VDSL 35b", wifi: "Wi-Fi 7 Tri-Band (18.5 Gbps)", ports: "1x 2.5GbE + 4x 1GbE", psu: "12V / 3.5A", extras: "DECT, Zigbee, SFP Cage" },
  "FRITZ!Box 5690 XGS": { conn: "Fiber XGS-PON (10 Gbps)", wifi: "Wi-Fi 7 (4x4, 7.2 Gbps)", ports: "1x 10GbE + 4x 1GbE", psu: "12V / 3.5A", extras: "DECT, Zigbee, XGS-PON" },
  "FRITZ!Box 5590 Fiber": { conn: "Fiber (AON / GPON / XGS-PON)", wifi: "Wi-Fi 6 (4x4, 3.6 Gbps)", ports: "1x 2.5GbE + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, 2x USB 3.0, SFP" },
  "FRITZ!Box 5530 Fiber": { conn: "Fiber (AON / GPON / XGS-PON)", wifi: "Wi-Fi 6 (2x2, 3 Gbps)", ports: "1x 2.5GbE + 2x 1GbE", psu: "12V / 1.5A", extras: "DECT, SFP Cage" },
  "FRITZ!Box 5491 / 5490 Fiber": { conn: "Fiber (5490=AON, 5491=GPON)", wifi: "Wi-Fi 5 (3x3, 1.75 Gbps)", ports: "4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0" },
  "FRITZ!Box 4690": { conn: "WAN Router (No Modem)", wifi: "Wi-Fi 7 (4x4, 6.9 Gbps)", ports: "1x 10GbE WAN + 1x 10GbE + 3x 2.5GbE", psu: "12V / 3.5A", extras: "DECT, USB 3.0" },
  "FRITZ!Box 4060": { conn: "WAN Router (No Modem)", wifi: "Wi-Fi 6 Tri-Band (6 Gbps)", ports: "1x 2.5GbE WAN + 3x 1GbE", psu: "12V / 2.5A", extras: "DECT, USB 3.0" },
  "FRITZ!Box 4050": { conn: "WAN Router (No Modem)", wifi: "Wi-Fi 6 (2x2, 3 Gbps)", ports: "1x 1GbE WAN + 3x 1GbE", psu: "12V / 1.5A", extras: "DECT, USB 2.0" },
  "FRITZ!Box 4040": { conn: "WAN Router (No Modem)", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "1x 1GbE WAN + 4x 1GbE", psu: "12V / 1.5A", extras: "USB 3.0 + USB 2.0" },
  "FRITZ!Box 6860 5G": { conn: "5G / LTE Cat 19 (1.3 Gbps)", wifi: "Wi-Fi 6 (2x2, 3 Gbps)", ports: "1x 1GbE PoE+", psu: "PoE+ Injector", extras: "DECT, Outdoor IP54" },
  "FRITZ!Box 6850 5G": { conn: "5G / LTE Cat 16 (1 Gbps)", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "DECT, SMA Antenna Ports" },
  "FRITZ!Box 6850 LTE": { conn: "4G LTE Cat 4 (150 Mbps)", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "4x 1GbE", psu: "12V / 2.0A", extras: "DECT, SMA Antenna Ports" },
  "FRITZ!Box 6890 LTE": { conn: "VDSL 35b + LTE Cat 6", wifi: "Wi-Fi 5 (4x4, 2.5 Gbps)", ports: "1x WAN + 4x 1GbE", psu: "12V / 2.5A", extras: "DECT, ISDN S0, Dual Failover" },
  "FRITZ!Box 6820 LTE": { conn: "4G LTE Cat 4/6 (150–300 Mbps)", wifi: "Wi-Fi 4 (450 Mbps)", ports: "1x 1GbE", psu: "12V / 1.0A", extras: "Compact Travel Router" },
  "FRITZ!Repeater 6000": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 6 Tri-Band (6 Gbps)", ports: "1x 2.5GbE + 1x 1GbE", psu: "12V / 2.0A", extras: "Dedicated 5GHz Backhaul" },
  "FRITZ!Repeater 3000 AX": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 6 Tri-Band (4.2 Gbps)", ports: "2x 1GbE", psu: "12V / 1.5A", extras: "Dedicated 5GHz Backhaul" },
  "FRITZ!Repeater 3000": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 5 Tri-Band (3 Gbps)", ports: "2x 1GbE", psu: "12V / 1.5A", extras: "Dedicated 5GHz Backhaul" },
  "FRITZ!Repeater 2400": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 5 (4x4, 2.3 Gbps)", ports: "1x 1GbE", psu: "Wall-Plug (230V)", extras: "Compact Wall-Plug" },
  "FRITZ!Repeater 1200 AX": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 6 (2x2, 3 Gbps)", ports: "1x 1GbE", psu: "Wall-Plug (230V)", extras: "Compact Wall-Plug" },
  "FRITZ!Repeater 1200": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 5 (2x2, 1.26 Gbps)", ports: "1x 1GbE", psu: "Wall-Plug (230V)", extras: "Compact Wall-Plug" },
  "FRITZ!Repeater 600": { conn: "Mesh Repeater (Wi-Fi Only)", wifi: "Wi-Fi 4 (2.4 GHz, 600 Mbps)", ports: "None", psu: "Wall-Plug (230V)", extras: "Ultra-Compact" },
  "FRITZ!WLAN Repeater 1750E": { conn: "Mesh Repeater / LAN Bridge", wifi: "Wi-Fi 5 (3x3, 1.75 Gbps)", ports: "1x 1GbE", psu: "Wall-Plug (230V)", extras: "Legacy (EOL)" }
};

// Environment compatibility (Browser window + Node.js module export)
if (typeof window !== 'undefined') {
  window.FRITZBOX_DATABASE = FRITZBOX_DATABASE;
  window.MODEL_SPECS = MODEL_SPECS;
  window.AVM_OUIS = AVM_OUIS;
  window.PRODUCTION_YEAR_MAP = PRODUCTION_YEAR_MAP;
  window.DAY_NAMES = DAY_NAMES;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FRITZBOX_DATABASE, MODEL_SPECS, AVM_OUIS, PRODUCTION_YEAR_MAP, DAY_NAMES };
}
