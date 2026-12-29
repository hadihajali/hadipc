# HadiPC

Interaktiver PC-Konfigurator zur Planung individueller Computer. **Portfolio-Demo** mit einem erweiterten Beispielkatalog – kein Preisvergleich in Echtzeit.

**Live-Demo:** https://pc.hadihajali.de

## Funktionen

- 190 Beispieloptionen in 8 Kategorien (CPU, Mainboard, RAM, GPU, SSD/HDD, Netzteil, Gehäuse und Kühlung)
- Suche, Preissortierung und Filter für passende Komponenten
- Office-, Gaming- und Performance-Beispielkonfigurationen
- Geschätzte Kosten, frei wählbares Budget und geschätzte Leistungsaufnahme
- Zehn Basisprüfungen: CPU-Sockel, RAM-Generation, Mainboard-Formfaktor, GPU-Länge, Kühler-Sockel und -Abmessungen, Speicheranschluss, Netzteil-Formfaktor, Grafikausgabe und Netzteilreserve
- Zwei Komponenten einer Kategorie vergleichen
- Konfigurationen im Browser speichern, laden und als CSV exportieren
- Deutsch, Englisch und Arabisch, Dark Mode und responsives Layout

## Technik

- Next.js, React, TypeScript
- Tailwind CSS, Lucide Icons
- JSON-Beispielkatalog und localStorage
- Deployment auf Vercel

## Lokal starten

```bash
cd HadiPC
npm ci
npm run dev
```

Dann http://localhost:3000 öffnen.

## Demo-Hinweis

Der Katalog enthält reale CPU/GPU-Modellfamilien sowie generische Beispielkonfigurationen für weitere Komponenten. Preise, Leistungswerte und Abmessungen sind illustrative Schätzungen, keine Live-Angebote oder verbindlichen Herstellerdaten. Die Basisprüfung ersetzt nicht die Prüfung konkreter Produktnummern, BIOS-Unterstützung, Stromanschlüsse, mechanischer Abstände und weiterer Herstellervorgaben.

**Portfolio:** https://hadihajali.de
