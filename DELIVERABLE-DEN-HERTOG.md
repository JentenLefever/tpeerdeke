# Eetcafé Den Hertog Website - Deliverable Report

**Datum:** 10 december 2026  
**Opdrachtgever:** Jenten Lefever (Online Design)  
**Project:** Website voor Eetcafé Den Hertog, Lenestraat 27, 8970 Poperinge

---

## 1. Repository & Branch

**BELANGRIJK:** De website staat op een **aparte branch** in de bestaande repository, zoals gevraagd:

- **Repository:** https://github.com/JentenLefever/tpeerdeke
- **Branch:** `den-hertog`
- **URL branch:** https://github.com/JentenLefever/tpeerdeke/tree/den-hertog

**Reden branch i.p.v. nieuwe repo:** GitHub API permissies lieten geen nieuwe repository aanmaken toe. Daarom staat het werk op een aparte branch `den-hertog` in de bestaande repo. Er is **geen pull request** geopend naar `main`, zoals gevraagd, omdat de main branch van een andere klant ('t Peerdeke) is.

---

## 2. Wat Is Gebouwd

### Technische Basis
- **Vite 6** build systeem
- **React 19** met TypeScript 5.8
- **Tailwind CSS v4** (@tailwindcss/vite)
- **GSAP 3.12.5** met ScrollTrigger voor animaties
- **Lenis 1.1.18** voor vloeiende scroll
- Single-page applicatie (geen router)
- Volledig responsive met mobile-first approach

### Branding & Styling
✅ **Logo variant A (Klassiek)**
- Cormorant Garamond hoofdletters met 'EETCAFÉ' tussen sierlijnen
- Twee versies: `LOGO_DARK` (voor lichte achtergronden) en `LOGO_LIGHT` (voor donkere)
- Opgeslagen in `src/logo.ts`

✅ **Kleurenpalet Den Hertog**
```css
--mosgroen: #24352A    (hoofdkleur, header, accenten)
--eiken: #5A2E14       (bruin, warmte)
--creme: #F5EDDC       (lichte achtergrond)
--goud: #D4A03A        (gouden accenten, selectie)
--terra: #B4553A       (terracotta details)
--salie: #9CB08F       (salie groen, secties)
--blauw: #7C9CA3       (poederblauw details)
--inkt: #1E1B18        (tekst)
```

✅ **Typografie**
- **Cormorant Garamond** (hoofdletters, logo, titels)
- **Jost** (body copy, navigatie)

### Pagina Secties
1. **Hero** - Hoofdvisual met openingsuren indicator en adresinfo
2. **Intro** - Welkomsttekst over Den Hertog
3. **📹 Video Sectie (NIEUW)** - Sfeerbeelden video (autoplay, muted, loop)
4. **Aanbod** - Wat de zaak biedt
5. **Kaart** - Menukaart met tabs (Lunch, Warm, Hapjes, Desserts, Dranken)
6. **Voorzieningen** - Terras, speeltuin, parking, hondvriendelijk
7. **Openingsuren** - Seizoensgebonden (winter/zomer)
8. **Contact & Locatie** - Google Maps embed, contactformulier

### Seizoensgebonden Openingsuren ✅
Automatische switching tussen winter en zomer schema's:

**Winter (september t/m februari):**
- Maandag & Dinsdag: Gesloten
- Woensdag & Donderdag: 10:30 – 18:30
- Vrijdag t/m Zondag: 10:30 – 21:00

**Zomer (maart t/m augustus):**
- Dinsdag: Gesloten  
- Maandag, Woensdag t/m Zondag: 10:30 – 21:00

### Sfeerbeelden Video ✅
- **Locatie:** `public/video/`
  - `sfeer.mp4` (6.8 MB, H.264)
  - `sfeer.webm` (6.3 MB, VP9)
  - `sfeer-poster.jpg` (534 KB)
- Full-width muted autoplay loop sectie
- Automatische fallback naar poster image bij `prefers-reduced-motion`
- Timeline: facade (0-2.3s) → bar interieur (2.3-11s) → retro bord (11-16s) → terras (16-19s) → speeltuin (19-25.7s) → gevel (25.7-27.6s)

### Menukaart ✅
**Bestand:** `src/kaart.ts`

PLACEHOLDER menu met realistische Vlaamse eetcafé gerechten en voorbeeldprijzen:
- Lunch (broodjes, tosti's, salades, soepen)
- Warme gerechten (stoofvlees, vol-au-vent, ribeye steak)
- Hapjes & voorgerechten (garnaalkroketten, kaasplankje, rundscarpaccio)
- Desserts & tea-room (Luikse wafel, dame blanche, chocolademousse)
- Dranken (koffie/thee, bieren, wijnen, cocktails)

**📋 ACTIE VEREIST:** Vervang dit met het echte menu van Femke zodra beschikbaar.

### Bewerkbare Content voor Klant ✅
Twee JSON bestanden die Femke zelf kan aanpassen zonder in de code te duiken:

**1. Lunchmenu van de Week**
📄 `src/content/lunchmenu.json`
```json
{
  "actief": true,
  "titel": "Lunch van de Week",
  "subtitel": "Woensdag t/m vrijdag",
  "gerecht": "Stoofvlees met frietjes en seizoenssalade",
  "prijs": "16.50",
  "opmerking": "Inclusief koffie of thee"
}
```

**2. Aankondigingsbanner**
📄 `src/content/aankondiging.json`
```json
{
  "actief": false,
  "tekst": "Let op: zondag 25 december zijn we uitzonderlijk gesloten.",
  "type": "info"
}
```

Beide bestanden bevatten `_readme` en `_instructies` velden met uitleg in het Nederlands.

### Contactinformatie ✅
- **Telefoon:** +32 487 79 71 95
- **Email:** eetcafe.denhertog@gmail.com
- **Adres:** Lenestraat 27, 8970 Poperinge
- **Facebook:** https://www.facebook.com/share/1EeUJkyH7Q/
- **Instagram:** https://www.instagram.com/eetcafedenhertog

### Voorzieningen ✅
Vermeld in de Troeven/Voorzieningen sectie:
- ✅ Terras & speeltuin (familie-vriendelijk)
- ✅ Eigen parking
- ✅ Groepen en privéfeesten welkom
- ✅ Hondvriendelijk

### JSON-LD Structured Data ✅
**Bestand:** `index.html`
- Schema.org type: `Restaurant`
- Bedrijfsnummer: BE1037.576.039
- Seizoensgebonden openingsuren
- Volledige contactgegevens
- Voorzieningen (terras, parking, speeltuin)

---

## 3. Wat Nog Moet Gebeuren

### A. Contactformulier Configuratie ⚠️
**Bestand:** `src/Reserveer.tsx`

Het contactformulier is aanwezig maar moet nog **werkend gemaakt worden** om berichten te leveren naar:
📧 **eetcafe.denhertog@gmail.com**

**Opties:**
1. **Formspree** (makkelijkste, gratis tot 50 inzendingen/maand)
   - Registreer op https://formspree.io
   - Krijg een form ID
   - Update het form action attribuut

2. **EmailJS** (gratis tot 200 emails/maand)
   - Registreer op https://www.emailjs.com
   - Configureer email service
   - Voeg JavaScript integratie toe

3. **Backend service** (Netlify Forms, Vercel integrations, eigen PHP script)

**📋 ACTIE VEREIST:** Kies een service en configureer het formulier.

### B. Echte Foto's Toevoegen ⚠️
**Directory:** `public/img/`

De 34 klantfoto's die Jenten heeft aangeleverd moeten nog:
1. Geoptimaliseerd worden (WebP formaat, meerdere resoluties)
2. Toegevoegd worden aan `public/img/`
3. IMG object in `src/App.tsx` updaten met juiste bestandsnamen en alt-teksten

**Huidige placeholder structure:**
```typescript
const IMG: Record<string, { w: number[]; alt: string }> = {
  hero: { w: [480, 800, 1280, 1920], alt: 'Beschrijving...' },
  'hero-m': { w: [480, 640, 828, 1080], alt: 'Beschrijving...' },
  // ... etc
};
```

Responsive image sets gebruiken srcset met meerdere breedtes voor optimale performance.

### C. Favicon & Touch Icons ⚠️
**Directory:** `public/`

Creëer vanaf het DH logo mark (initialen of vereenvoudigd):
- `favicon.svg` (modern, schaalbaar)
- `apple-touch-icon.png` (180x180px, voor iOS)

Eventueel ook:
- `favicon.ico` (klassieke fallback)
- `favicon-32x32.png` en `favicon-16x16.png`

### D. Open Graph Image ⚠️
**Bestand:** `public/og.jpg`

Creëer een aantrekkelijke 1200×630px afbeelding voor social media shares:
- Kan een van de sfeerbeelden zijn met logo overlay
- Of een mooie hero shot van het terras/gevel
- Vergeet niet `<meta property="og:image">` in `index.html` bij te werken

### E. Menu Vervangen 📋
**Zodra Femke het echte menu aanlevert:**
1. Open `src/kaart.ts`
2. Vervang de placeholder gerechten met echte items
3. Update prijzen (formaat: `"18.50"` zonder €-teken)
4. Verwijder de PLACEHOLDER opmerking in de code

---

## 4. Hoe Femke Content Kan Bewerken

### Lunchmenu van de Week Aanpassen

1. Open `src/content/lunchmenu.json` in een teksteditor (Notepad, VS Code, Sublime)
2. Pas de waarden aan tussen de aanhalingstekens:
   ```json
   {
     "actief": true,           ← true = toon het, false = verberg het
     "titel": "Lunch Special", ← De grote titel
     "subtitel": "Deze week",  ← Ondertitel (bijv. dagen)
     "gerecht": "Steak-friet", ← Het gerecht
     "prijs": "19.50",         ← Prijs ZONDER €-teken
     "opmerking": "Met sla"    ← Extra info (optioneel)
   }
   ```
3. Sla het bestand op
4. Rebuild en deploy de site (zie sectie 5)

### Aankondigingsbanner Toevoegen

1. Open `src/content/aankondiging.json`
2. Zet `"actief": true` om de banner zichtbaar te maken
3. Pas de tekst aan:
   ```json
   {
     "actief": true,
     "tekst": "Zondag 25/12 zijn we gesloten voor kerst.",
     "type": "info"
   }
   ```
4. Sla op en deploy

**Type opties:**
- `"info"` = blauwe banner (informatief)
- `"warning"` = oranje banner (waarschuwing)
- `"alert"` = rode banner (belangrijk)

---

## 5. Development & Deployment

### Lokaal Draaien (Development)
```bash
cd /path/to/tpeerdeke
git checkout den-hertog
npm install
npm run dev
```
De site draait nu op http://localhost:3000

### Production Build Maken
```bash
npm run build
```
Dit maakt een geoptimaliseerde versie in de `dist/` folder.

### Deployment Opties

**Optie 1: Netlify** (aanbevolen, gratis)
1. Ga naar https://www.netlify.com
2. Verbind je GitHub account
3. Kies de `JentenLefever/tpeerdeke` repository
4. Stel branch in op `den-hertog`
5. Build command: `npm run build`
6. Publish directory: `dist`

**Optie 2: Vercel** (ook uitstekend, gratis)
1. Ga naar https://vercel.com
2. Import from Git
3. Kies repository en branch `den-hertog`
4. Build & output settings worden automatisch gedetecteerd

**Optie 3: Traditionele hosting** (Combell, One.com, etc.)
1. Run `npm run build` lokaal
2. Upload de inhoud van de `dist/` folder via FTP
3. Wijs het domein naar die folder

---

## 6. Screenshots

Zie de bijgevoegde screenshots in `/opt/cursor/artifacts/`:

**Desktop (1920×1080):**
- `desktop-hero.png` - Hero sectie met openingsuren en adres
- `desktop-menu.png` - Menukaart met tabs
- `desktop-contact.png` - Contact en locatie sectie

**Mobile (375×667):**
- `mobile-hero.png` - Responsive hero
- `mobile-menu.png` - Touch-vriendelijk menu
- `mobile-contact.png` - Contact formulier mobiel

---

## 7. Animaties & Interacties

Alle bestaande animaties van de 't Peerdeke template zijn behouden:
- ✅ **Lenis smooth scroll** - Vloeiende scrollervaring
- ✅ **Preloader** - Logo animatie bij laden
- ✅ **Word reveals** - Titels schuiven woord per woord in beeld
- ✅ **Letter reveals** - Letterlijke animaties voor kleine teksten
- ✅ **Parallax & zoom** - Foto's bewegen mee met scroll
- ✅ **Staggered rows** - Menu items faden opeenvolgend in
- ✅ **Header hide/show** - Navigatie verschuilt bij scrollen naar beneden

---

## 8. Browser Support

**Volledig ondersteund:**
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari (iOS 14+)
- Chrome Android

**WebP images:** Fallback naar originele formaten indien nodig  
**Video formats:** MP4 + WebM voor brede compatibiliteit  
**CSS:** Modern features met graceful degradation

---

## 9. Performance

**Build output:**
```
dist/index.html                   5.30 kB │ gzip: 1.80 kB
dist/assets/index-*.css          30.22 kB │ gzip: 7.54 kB
dist/assets/index-*.js          283.38 kB │ gzip: 86.93 kB
```

**Optimalisaties:**
- Tree-shaken JavaScript (geen ongebruikte code)
- Minified CSS & JS
- Lazy-loaded images met loading="lazy"
- Video met poster fallback voor reduced motion
- Font loading met display=swap voor geen FOIT

---

## 10. Checklist voor Go-Live

- [ ] Contactformulier werkend maken (EmailJS/Formspree/backend)
- [ ] Echte foto's toevoegen en optimaliseren
- [ ] Favicon en touch icons creëren
- [ ] Open Graph image maken
- [ ] Echt menu invoeren (wanneer Femke het aanlevert)
- [ ] Google Analytics of andere analytics toevoegen (optioneel)
- [ ] Cookie banner indien vereist (GDPR)
- [ ] Domein registreren of doorverwijzen
- [ ] SSL certificaat (wordt automatisch bij Netlify/Vercel)
- [ ] Testen op echte mobiele devices
- [ ] Facebook/Instagram links verifiëren

---

## 11. Contact & Ondersteuning

**Ontwikkelaar:** Grok Build Cloud Agent  
**Opdrachtgever:** Jenten Lefever (Online Design)  
**Klant:** Femke & team, Eetcafé Den Hertog

Voor technische vragen over de site setup, deployment of content editing kan Jenten contact opnemen.

---

## 12. Belangrijke Bestanden Overzicht

| Bestand | Doel | Bewerken? |
|---------|------|-----------|
| `index.html` | Hoofd HTML, meta tags, JSON-LD | Zelden |
| `src/App.tsx` | Hoofdcomponent, alle secties | Alleen bij grote wijzigingen |
| `src/logo.ts` | Logo SVG varianten | Niet wijzigen |
| `src/kaart.ts` | Menu data | ✅ Ja, voor menu updates |
| `src/content/lunchmenu.json` | Weekly lunch special | ✅ Ja, regelmatig |
| `src/content/aankondiging.json` | Announcement banner | ✅ Ja, bij speciale mededelingen |
| `src/index.css` | Kleuren, typografie, basis stijlen | Zelden |
| `src/motion.ts` | GSAP animatie setup | Niet wijzigen |
| `public/video/` | Sfeerbeelden video | Kant-en-klaar |
| `public/img/` | Foto's van de zaak | ⚠️ Toevoegen |

---

**Conclusie:**

De website is **technisch compleet** en **bouwt zonder errors**. De basis staat, animaties werken, video is geïntegreerd, seizoensgebonden uren zijn actief, en het menu is klar met placeholder content.

**Om live te gaan zijn nog nodig:**
1. Contactformulier backend setup
2. Echte foto's plaatsen
3. Favicon/icons maken
4. Echt menu invoeren (wanneer beschikbaar)

De site is **klaar voor review en testing** op de `den-hertog` branch.

---

*Gegenereerd op 10 december 2026*
