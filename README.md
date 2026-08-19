# DYAI Fehlerarchiv (`project.dyai.cloud`)

Ein öffentliches, nummeriertes Verzeichnis von Fehlmoden in KI-Systemen.
Geführt von Benjamin Poersch unter der Marke DYAI — „Design Your Augmented Intelligence".

---

## 1. Wie ein neuer Eintrag hinzugefügt wird

1. **Datei anlegen**: Kopiere `vorlage-eintrag.html` und benenne die neue Datei nach der nächsten fortlaufenden Fundnummer (z. B. `f-004.html`).
2. **Metadaten setzen**:
   - `<title>`, `<meta name="description">` und `<link rel="canonical" href="https://project.dyai.cloud/f-004.html">` anpassen.
   - Datum im Format `YYYY-MM-DD` für `<time datetime="...">` eintragen.
   - Betroffenes System und Klassifikation in den Meta-Grid eintragen.
3. **Die 5 festen Inhaltsabschnitte befüllen** (Reihenfolge unveränderlich):
   - `Was passiert`: Konkrete Schilderung der Fehlleistung.
   - `Unter welchen Bedingungen`: Rahmenbedingungen und Parameter.
   - `Wie man es nachstellt`: Unabhängig verifizierbare Prüfschritte.
   - `Was daran offen ist`: Ungeprüfte Annahmen, fehlende Daten, Limitationen.
   - `Fuß`: Stand des Eintrags mit Datum aktualisieren.
4. **Formfamilie zuweisen**: Wähle entweder Familie A (Kreis/Orbit) oder Familie B (Diagonale/Parallelogramm).

---

## 2. Wie ein Signet aus den Daten eines Fundes entsteht

Jedes Signet ist eine asymmetrische SVG-Vektorkomposition im Swiss-/Bauhaus-Stil mit mindestens 60 % Negativraum. Es ist kein beliebiges Ornament, sondern **zeichnet den spezifischen Fund**:

1. **Formfamilie wählen**:
   - **Familie A (Kreis / Orbit)**: Geeignet für zyklische, zirkuläre oder asymptotische Prozesse (z. B. Divergenzbögen, konzentrische Sättigungskurven).
   - **Familie B (Diagonale / Parallelogramm)**: Geeignet für lineare, gestufte oder achsenbezogene Befunde (z. B. diskrete Zählungen, 45°-Knicke, diskrete Fehlerpunkte).
2. **Körniges Graustufenfeld (`<polygon>` oder `<circle>`)**:
   - Verwendet den Filter `filter="url(#grain-filter-fxxx)"` (in SVG deklariert via `feTurbulence` und `feColorMatrix`).
3. **Zinnober-Akzentfläche (`#C42E17`)**:
   - Stammt aus derselben Familie, liegt versetzt über dem Feld und nutzt `mix-blend-mode: multiply` mit einer Deckkraft von ca. 85–90 %.
4. **Haarlinien-Annotationen (`#101010`, 0,5–0,75 px)**:
   - Achsen, Knicklinien, Ticks, Rasterpunkte und Kurvenzüge.
5. **Datenpunkte**:
   - Gefüllte Punkte (`#101010` oder `#C42E17`) markieren nachgewiesene/dokumentierte Stellen.
   - Umrisspunkte (`fill="#FAF9F6" stroke="#101010"`) markieren offene/nicht geprüfte Stellen.
6. **Mikrotypografie**:
   - Ein prägnantes, letterspaced Label in Großbuchstaben (z. B. `7 STELLEN · 3 DOKUMENTIERT`) plus die zweistellige Fundziffer (z. B. `04`).

---

## 3. Wo Feed, Index und Sitemap nachzuziehen sind

Nach dem Hinzufügen von `f-004.html`:

1. **`index.html`**:
   - Eine neue Tabellenzeile (`<tr>`) an oberster Stelle der Tabelle einfügen (absteigend nach Datum sortiert).
   - Passendes 12-px-Glyph der Formfamilie (A oder B) in die erste Zelle setzen.
   - Stand im Archivkopf aktualisieren.
2. **`feed.xml`**:
   - Einen neuen `<entry>`-Knoten mit Titel, Link, ID, Datum und Zusammenfassung ganz oben einfügen.
   - Den `<updated>`-Zeitstempel des Feeds auf das aktuelle Datum setzen.
3. **`sitemap.xml`**:
   - Einen neuen `<url>`-Block für `https://project.dyai.cloud/f-004.html` hinzufügen.
4. **`vite.config.ts` (Build-Konfiguration)**:
   - Den neuen Eintrag unter `rollupOptions.input` ergänzen:
     ```js
     f004: path.resolve(__dirname, 'f-004.html')
     ```

---

## 4. Offene Platzhalter

Folgende Platzhalter sind im Code bewusst markiert und müssen vor dem Produktivgang mit realen Kontaktdaten versehen werden:

| Datei | Stelle | Platzhalter-Markierung |
| :--- | :--- | :--- |
| `einreichen.html` | Kontakt-Bereich | `[PLATZHALTER E-MAIL]` |
| `impressum.html` | § 5 DDG Anschrift | `[PLATZHALTER STRASSE UND HAUSNUMMER]`, `[PLATZHALTER PLZ UND ORT]`, `[PLATZHALTER LAND]` |
| `impressum.html` | Kontakt | `[PLATZHALTER E-MAIL]`, `[PLATZHALTER TELEFON]` |
| `impressum.html` | § 18 MStV | `[PLATZHALTER ANSCHRIFT]` |
| Alle Seiten (Footer) | Link zur Person | `https://ben.poersch.online` (verlinkt auf persönliche Domain) |

---

## 5. Technische Hinweise

- **Keine externen Abhängigkeiten**: Keine Google Fonts, keine CDNs, kein Tracking.
- **System-Schriften**: System-Grotesk für Fließtext, Monospace für Nummern, Daten, Codes und Mikro-Labels.
- **Drucklayout**: Automatischer Ausblendungsmechanismus für Navigation und Toner-sparende Filterumgehung bei `@media print`.
