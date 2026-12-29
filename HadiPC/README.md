# HadiPC

Ein mehrsprachiger, responsiver PC-Konfigurator von Hadi Al Hajali. Deutsch (Standard), Englisch und Arabisch, Light/Dark Mode, Beispielkonfigurationen, Preis- und Leistungsübersicht, Kompatibilitätsprüfung und CSV-Export.

## Lokal starten
```sh
npm ci
npm run dev
```
Open http://localhost:3000. Check the production build with `npm run build`.

## Deployment
Create an independent GitHub repository (suggested: `hadipc`), push all source files including the lockfile, then import it as a Next.js project in Vercel. No environment secrets are required. Add `pc.hadihajali.de` as a custom domain and use the exact DNS record provided by Vercel in Porkbun; keep existing DNS records intact.

## Limitations
The JSON catalog contains representative parts and illustrative estimates, not real-time shop prices. The basic compatibility rules cover socket, memory generation, board form factor, GPU example length and PSU headroom. It does not verify BIOS support, exact vendor dimensions, connectors, cooler clearance, storage interfaces or all electrical constraints. Before buying hardware, verify the manufacturer's exact specifications. Saved builds remain in the current browser.
