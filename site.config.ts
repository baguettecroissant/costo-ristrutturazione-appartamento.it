/**
 * ⭐ SITE CONFIGURATION — costo-ristrutturazione-appartamento.it
 * Niche : Ristrutturazione appartamento — Guida, Prezzi & Preventivi Locali 2026
 */
export const siteConfig = {
  // === IDENTITÀ ===
  domain: "costo-ristrutturazione-appartamento.it",
  name: "Costo Ristrutturazione Appartamento",
  tagline: "Ristrutturazione appartamento — Prezzi al mq & Preventivi Locali 2026",
  description: "Quanto costa ristrutturare un appartamento nel 2026? Scopri il listino prezzi al mq, i costi per monolocali, bilocali e quadrilocali, le detrazioni fiscali e richiedi fino a 4 preventivi gratuiti da ditte verificate nella tua zona.",

  // === NICHE ===
  niche: {
    slug: "ristrutturazione-appartamento",
    name: "Ristrutturazione Appartamento",
    nameShort: "Ristrutturazione Appartamento",
    emoji: "🏢",
    icon: "building",
    seoTitleTemplate: "Costo ristrutturazione appartamento a {city} | Preventivi 2026",
    metaDescTemplate: "Quanto costa ristrutturare un appartamento a {city}? Da {PREZZO_MIN}€ a {PREZZO_MAX}€/mq. Confronta fino a 4 preventivi gratuiti da ditte verificate.",
    heroTitle: "Costo Ristrutturazione Appartamento: Guida, Prezzi al Mq & Preventivi 2026",
    heroSubtitle: "Confronta fino a 4 preventivi gratuiti da imprese edili verificate nella tua zona. Servizio 100% gratuito e senza impegno.",
  },

  // === PRIX ===
  pricing: [
    { service: "Rinfrescata leggera (tinteggiatura, pavimenti, finiture)", price: "250 – 450€ / mq", details: "Tinteggiatura, sovrapposizione pavimenti, piccoli ritocchi ed edilizia libera" },
    { service: "Ristrutturazione parziale (bagno e/o cucina + impianti parziali)", price: "500 – 800€ / mq", details: "Rifacimento completo di bagno o cucina, aggiornamento parziale degli impianti" },
    { service: "Ristrutturazione completa (chiavi in mano, tutti gli impianti)", price: "900 – 1.400€ / mq", details: "Rifacimento totale impianti (idrico, elettrico, gas), massetti, intonaci e finiture" },
    { service: "Ristrutturazione di pregio (design, domotica, materiali premium)", price: "1.400 – 2.000€+ / mq", details: "Materiali di alta gamma, domotica, impianti ad alta efficienza energetica (VMC, riscaldamento radiante)" },
    { service: "Abbattimento tramezzo per open space (compreso smaltimento)", price: "40 – 80€ / mq", details: "Demolizione di pareti non portanti, rimozione vecchi rivestimenti e trasporto a discarica autorizzata" },
    { service: "Rifacimento impianto elettrico a norma (punto luce)", price: "45 – 70€ / punto", details: "Cablaggio completo a norma CEI 64-8 con quadro elettrico certificato" }
  ],
  pricingNote: "Prezzi medi indicativi in Italia per il 2026, IVA esclusa. I costi possono variare in base alla città, alla tipologia dell'edificio (condominio, palazzo storico) e alla qualità dei materiali scelti.",

  // === AIDES ===
  aids: [
    { name: "Bonus Casa 50% (Ristrutturazione)", amount: "Detrazione IRPEF 50%", condition: "Detrazione per manutenzione straordinaria o ordinaria su parti comuni, ripartita in 10 anni (tetto spesa 96.000€)" },
    { name: "Ecobonus (Riqualificazione Energetica)", amount: "Detrazione 50% – 65%", condition: "Per sostituzione infissi ad alta efficienza, cappotto termico e pompe di calore" },
    { name: "IVA Agevolata 10%", amount: "Aliquota IVA ridotta", condition: "Applicabile su prestazioni di servizi e manodopera per interventi di recupero edilizio" },
    { name: "Bonus Mobili ed Elettrodomestici", amount: "Detrazione 50%", condition: "Per acquisto mobili e grandi elettrodomestici classe energetica elevata, fino a 5.000€ di spesa" },
  ],

  // === MONÉTISATION (EDILNET) ===
  edilnet: {
    partnerId: "tpq5I",
    campaignId: "L5y29",
    affiliateLink: "http://affiliationsoftware.co/edilnet/script/redirect.php?a=tpq5I&b=L5y29",
    banners: {
      leaderboard: "L5y29",      // 729x90
      mobile: "L5y29",           // 320x100
      rectangleLarge: "L5y29",   // 336x280
      halfPage: "L5y29",         // 300x600
      mediumRectangle: "L5y29"   // 300x250
    }
  },

  // === COULEURS ===
  colors: {
    primary: "1A365D",     // Blu notte — immobiliare/fiducia
    primaryDark: "102A43", // Dark slate
    accent: "38B2AC",      // Verde teal
    dark: "1A365D",        // Deep blue notte
  },

  // === PROCESSUS ===
  process: [
    { title: "Descrivi il tuo progetto", desc: "Indica la metratura dell'appartamento, il tipo di ristrutturazione desiderata, il CAP e le tempistiche.", icon: "📋", duration: "2 min" },
    { title: "Ricevi fino a 4 preventivi", desc: "Le migliori imprese edili verificate della tua città ti contatteranno per proporti le loro offerte.", icon: "📨", duration: "24-48 ore" },
    { title: "Confronta e scegli", desc: "Valuta le offerte ricevute, i materiali inclusi, le tempistiche di cantiere e seleziona l'opzione migliore per te.", icon: "⚖️" },
    { title: "Inizio lavori in sicurezza", desc: "La ditta scelta realizzerà i lavori a regola d'arte fornendo la dichiarazione di conformità e supportando l'accesso ai bonus.", icon: "🏗️", duration: "Variabile" },
  ],

  // === FAQ ===
  faq: [
    {
      q: "Quanto costa ristrutturare un appartamento al mq nel 2026?",
      a: "In Italia, il costo medio per la ristrutturazione di un appartamento nel 2026 oscilla tra i 250€ e i 2.000€ al metro quadro. Un rinnovo leggero ed estetico costa circa 250€ – 450€/mq, un intervento parziale (bagno/cucina e impianti parziali) si attesta sui 500€ – 800€/mq, mentre una ristrutturazione completa chiavi in mano oscilla tra 900€ e 1.400€/mq. Finiture di pregio e domotica possono superare i 2.000€/mq."
    },
    {
      q: "Quali sono le agevolazioni fiscali attive per la ristrutturazione di un appartamento?",
      a: "Nel 2026 è possibile beneficiare del Bonus Casa (Bonus Ristrutturazioni) che prevede una detrazione IRPEF del 50% delle spese documentate fino a un massimo di 96.000€, ripartita in 10 anni. Per gli interventi di miglioramento energetico è attivo l'Ecobonus (detrazione al 50%-65%) e si applica l'aliquota IVA agevolata al 10% sulle prestazioni di servizi e manodopera."
    },
    {
      q: "Serve il permesso del condominio per ristrutturare un appartamento?",
      a: "Non serve alcuna autorizzazione da parte del condominio se i lavori avvengono all'interno della proprietà privata e non toccano le parti comuni dell'edificio o il decoro architettonico. È comunque obbligatorio comunicare l'inizio dei lavori all'amministratore e rispettare gli orari per i rumori stabiliti dal regolamento condominiale."
    },
    {
      q: "Quali permessi comunali servono per i lavori in appartamento?",
      a: "I lavori puramente estetici (pavimenti, tinteggiatura) rientrano nell'edilizia libera. Se invece si abbattono o spostano tramezzi (creazione open space), si rifanno gli impianti o si crea un secondo bagno, è obbligatorio presentare la CILA (Comunicazione Inizio Lavori Asseverata) firmata da un tecnico abilitato. Per modifiche strutturali (aperture su muri portanti) occorre la SCIA."
    },
    {
      q: "Quanto tempo ci vuole per ristrutturare un appartamento?",
      a: "Le tempistiche variano in base alla superficie e alla complessità del progetto. In media, per un appartamento da 80 mq: un rinnovo parziale o leggero si completa in 2-3 settimane; una ristrutturazione completa (con rifacimento impianti e massetti) richiede tra le 4 e le 8 settimane lavorative."
    },
    {
      q: "Come posso risparmiare sulla ristrutturazione del mio appartamento?",
      a: "Il modo migliore per risparmiare è confrontare più preventivi dettagliati. Richiedendo un preventivo gratuito sul nostro portale, riceverai fino a 4 offerte da imprese edili verificate nella tua zona. Potrai confrontare nel dettaglio i costi della manodopera, i materiali proposti e i tempi di esecuzione, scegliendo la soluzione più conveniente."
    }
  ],

  // === TRUST ===
  trustBadges: ["Imprese Verificate", "Preventivi Gratuiti", "Senza Impegno", "Bonus Casa 50%"],

  // === CONTENT BLOCKS ===
  introText: `La ristrutturazione di un appartamento rappresenta uno dei modi migliori per valorizzare il tuo investimento immobiliare, migliorando al tempo stesso il comfort e l'efficienza degli spazi quotidiani. Che si tratti di un monolocale da ottimizzare o di un quadrilocale da ridistribuire per creare un moderno open space, pianificare con cura l'intervento consente di evitare imprevisti e ottimizzare le spese.
 
Rifare gli impianti tecnologici (elettrico e idraulico) e migliorare l'isolamento acustico e termico sono passaggi fondamentali per rivalutare gli appartamenti più datati, specialmente quelli all'interno di condomini anni '60, '70 o '80. Sfruttando le detrazioni fiscali attive nel 2026, avviare i lavori di ristrutturazione quest'anno conviene più che mai.`,

  whyChooseUs: [
    "Ricevi fino a 4 preventivi gratuiti da ditte edili referenziate nella tua zona",
    "Servizio 100% gratuito e senza alcun obbligo o impegno",
    "Confronta preventivi dettagliati per materiali, manodopera e tempistiche",
    "Aziende qualificate con partita IVA attiva e regolarità contributiva (DURC)",
    "Supporto per l'accesso ai Bonus Casa al 50% e all'IVA agevolata al 10%",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
