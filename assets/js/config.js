/* ==========================================================================
   FIRMENDATEN – HIER ZENTRAL ANPASSEN
   Alle Seiten (Startseite, Fahrzeuge, Impressum, Footer …) lesen ihre
   Kontaktdaten aus dieser Datei. Einfach die Werte ersetzen, speichern,
   hochladen – fertig.
   ========================================================================== */
window.AZN_CONFIG = {
  name: "Automobilzentrum Nagold",
  legalName: "",                              // Impressum: vollständiger Firmenname inkl. Rechtsform, z. B. "Automobilzentrum Nagold GmbH" oder "Max Mustermann e.K." (leer = name)
  owner: "Inhaber: Mohamed Omar",          // Impressum: "Inhaber: …" (Einzelunternehmen) bzw. "Geschäftsführer: …" (GmbH)
  street: "Ferdinand-Porsche-Str. 20",
  zip: "72202",
  city: "Nagold",

  phone: "+4915901484988",                    // für Klick-zum-Anrufen (ohne Leerzeichen)
  phoneDisplay: "01590 1484988",              // so wird die Nummer angezeigt
  whatsapp: "4915901484988",                  // WhatsApp-Nummer ohne + und ohne 0 am Anfang
  email: "automobilzentrum.nagold@gmail.com",

  vatId: "",                                  // Impressum: USt-IdNr. (leer lassen, wenn keine vorhanden)
  register: "",                               // Impressum: z. B. "Amtsgericht Stuttgart HRB 000000" (leer lassen, wenn nicht vorhanden)

  hours: [
    ["Mo – Fr", "08:00 – 18:00"],
    ["Samstag", "09:00 – 17:00"],
    ["Sonntag", "geschlossen"]
  ],
  // Für die Anzeige „Jetzt geöffnet / geschlossen“ (leer = geschlossen)
  schedule: { mo: "08:00-18:00", di: "08:00-18:00", mi: "08:00-18:00", do: "08:00-18:00", fr: "08:00-18:00", sa: "09:00-17:00", so: "" },

  // ===== mobile.de =====
  // Die Seite „Fahrzeuge“ zeigt den kompletten Bestand in einem mobile.de-Fenster.
  // Neue Fahrzeuge erscheinen dort automatisch, verkaufte verschwinden automatisch.
  //
  // Kunden-ID (meist 8-stellig) – SO FINDEN: home.mobile.de/AutomobilzentrumNagold im Browser öffnen,
  // auf „Über uns“ / „Impressum“ / ein Fahrzeug tippen → in der Adresszeile steht "customerId=12345678".
  // Hier die Zahl eintragen (oder einfach die ganze Adresse mit customerId=… hineinkopieren).
  mobileDeCustomerId: "49470896",

  // Adresse der Händlerseite auf mobile.de (für „In neuem Tab öffnen“ / „Direkt auf mobile.de ansehen“)
  mobileDeUrl: "https://home.mobile.de/AutomobilzentrumNagold",

  // Nur falls KEINE Kunden-ID eingetragen ist: diese Adresse wird im Fenster gezeigt
  // (z. B. der „Bestandslink“ aus dem mobile.de-Händlerbereich unter „Inseratseinbindung“).
  mobileDeEmbed: "https://home.mobile.de/AutomobilzentrumNagold",

  // ===== Fahrzeugankauf =====
  // Der Ankauf hat eine eigene Website „Ankauf Station“ (Repository „ankaufstatiom“). Alle „Ankauf“-Links
  // der Hauptseite führen dorthin; alte Links auf …/#ankauf werden automatisch weitergeleitet.
  ankaufUrl: "https://ankaufstation-automobilzentrumnagold.de",

  // ===== Formulare =====
  // "mail"   = Absenden öffnet ein Auswahl-Menü (Mail-App, Gmail, Outlook, WhatsApp) mit fertiger E-Mail.
  //            Fotos hängt der Kunde selbst in seiner Mail an. Funktioniert überall, ohne Server.
  // "server" = direkter Versand über PHP (api/anfrage.php) inkl. Foto-Upload und PDF – nur mit Webspace + PHP.
  formMode: "mail",

  // ===== Google-Bewertungen =====
  // Werte aus dem Google-Unternehmensprofil übernehmen. Solange rating 0 ist,
  // wird der Bewertungsbereich auf der Startseite ausgeblendet.
  google: {
    rating: 5.0,        // Durchschnitt, z. B. 4.9
    count: 2,           // Anzahl aller Bewertungen auf Google, z. B. 87
    profileUrl: "https://share.google/aqHipZqco8hBPdQ9t", // Link zum Google-Profil (Google Maps → Teilen → Link kopieren). Leer = Google-Maps-Suche
    reviewUrl: "",      // Link „Bewertung schreiben“ (Google-Unternehmensprofil → „Bewertungen erhalten“). Leer = profileUrl
    reviews: [
      // Ausgewählte echte Bewertungen, z. B.:
      // { name: "Max M.", stars: 5, date: "Oktober 2026", text: "Sehr freundliche Beratung …" },
      { name: "Ziko", stars: 5, date: "November 2026", text: "Ein wirklich hervorragendes Autohaus! Vom ersten Kontakt an fühlt man sich bestens aufgehoben. …" },
      { name: "Simon", stars: 5, date: "November 2026", text: "Absolut empfehlenswert! Sehr freundliches und kompetentes Team, super Beratung und ein rundum reibungsloser Ablauf. …" },
    ]
  }
};
