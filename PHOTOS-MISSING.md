# Photos Not Accessible

## Issue

The user mentioned: "You received foto-01..34.webp under uploads/ (with fotos.md for placement)"

However, these files are **not accessible** in any location on this agent:
- Not in `/agent/uploads/`
- Not in `/agent/repos/tpeerdeke/`
- Not in `/tmp/`
- Not found via recursive search

## What Was Completed Instead

✅ **Favicon & Icons:**
- `public/favicon.svg` - DH monogram
- `public/apple-touch-icon.png` - 180×180 PNG
- `public/og.jpg` - 1200×630 Open Graph image
- Updated `index.html` to reference these

✅ **Contact Form:**
- Wired to FormSubmit.co AJAX endpoint
- Posts to: `https://formsubmit.co/ajax/eetcafe.denhertog@gmail.com`
- Shows loading/success/error states
- **Note:** First submission triggers activation email to client

✅ **Vercel Ready:**
- Standard Vite build setup
- Outputs to `dist/`
- No `vercel.json` needed (auto-detected)

## What Still Needs Photos

When the 34 photos become available, they need to be:

1. **Optimized** into responsive sizes using sharp:
   ```bash
   # Example for each photo
   sharp foto-01.webp -o public/img/hero-480.webp --width 480
   sharp foto-01.webp -o public/img/hero-800.webp --width 800
   sharp foto-01.webp -o public/img/hero-1280.webp --width 1280
   sharp foto-01.webp -o public/img/hero-1920.webp --width 1920
   ```

2. **Phone photos 13-29** need:
   - Tight cropping (remove dead space)
   - Photo 32 needs straightening

3. **Placed in sections:**
   - Hero (desktop + mobile versions)
   - Atmosphere / interior
   - Terrace & playground
   - Food shots
   - Groups / parties
   - Bar / "toog"

4. **Update IMG object** in `src/App.tsx`:
   ```typescript
   const IMG: Record<string, { w: number[]; alt: string }> = {
     hero: { w: [480, 800, 1280, 1920], alt: 'Description...' },
     'hero-m': { w: [480, 640, 828, 1080], alt: 'Mobile version...' },
     terras: { w: [480, 800, 1280], alt: 'Sunny terrace...' },
     // etc for all 34 photos
   };
   ```

5. **Update components** to use real photo names instead of placeholder references

## Current State

The site builds successfully and is functional, but uses:
- Placeholder/missing image references in hero
- Video section works (sfeer.mp4/webm already in place)
- All other functionality complete

## Next Steps

1. Upload foto-01..34.webp to this agent or provide access
2. Run photo optimization script
3. Update IMG references in App.tsx
4. Test that all images load correctly
5. Take fresh screenshots showing real photos

---

**Commit SHA:** b08ee18  
**Branch:** den-hertog  
**Status:** Functional but needs photos
