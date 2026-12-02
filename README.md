# Varna Chems — Next.js App Router Rebuild

Rebuilt website for **Varna Chems** (Hyderabad, India) using **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP ScrollTrigger**, **Fuse.js**, **react-hook-form + zod**, and **nodemailer**.

---

## 1. Windows PowerShell Run Steps

```powershell
Set-Location "d:\Projects\varna-chems-next"

# 1. Install dependencies (first time only)
npm install

# 2. Re-import products from data/products-source.xlsx -> data/products.json
npm run import-products

# 3. Start local development server
npm run dev

# 4. Production build & start
npm run build
npm run start
```

### Environment Variables (`.env.local`)
Copy `.env.example` to `.env.local` and configure SMTP credentials for `/api/contact`:
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO`

---

## 2. Home Page Section & Animation Matrix ("Varna = Colour")

| # | Section | Theme Color | Background Effect (`components/backgrounds/`) | Entry Animation | Hover Effect |
|---|---|---|---|---|---|
| 1 | **Hero Banner** | Full Logo Spectrum | Interactive `MoleculeCanvas` (drifting nodes + bonds attracted to mouse) + 4-banner crossfade & Ken-Burns parallax | Word-by-word headline reveal + typing tagline | Interactive molecule attraction + CTA lift |
| 2 | **About + Key Personnel** | Orange (`#F7941D`) | `HexagonLatticeBg` (slowly rotating hexagon lattice) | Clip-path wipe + flipping personnel cards | Card lifts + molecule icon draws beside name |
| 3 | **Our Philosophy** | Green (`#7AB929`) | `LeafMoleculeBg` (drifting leaf-and-molecule particles) | Staggered mask-reveal statements | Subtle card elevation |
| 4 | **Product Categories** | Blue (`#0093D8`) | `RisingBubblesBg` (rising laboratory bubbles) | Grid reveal | Molecule icon builds via `stroke-dashoffset` + lift |
| 5 | **Featured Products** | Yellow (`#FFC20E`) | `PeriodicGridBg` (periodic-table tile grid lighting near cursor) | GSAP ScrollTrigger pinned horizontal scroll carousel | Tile highlight + card lift |
| 6 | **Custom Synthesis** | Red (`#E8412C`) | `ReactionArrowBg` (scrubbed `reactants -> arrow -> product` on scroll) | Step cards reveal | Confidentiality badge emphasis |
| 7 | **Capabilities** | Purple (`#6A3F9A`) | `FloatingMoleculesBg` (floating molecular-structure field) | 42 reaction chips cascade in a wave | Chip glows & nearby chips repel slightly |
| 8 | **Quality + Manufacturing** | Teal / Ink (`#1F2F3D`) | `TestTubeFillBg` (test tube filling with liquid on scroll) | Animated counters | Clean card border emphasis |
| 9 | **CTA Band** | All Logo Colors | `AuroraMeshBg` (slow multicolor aurora gradient) | Glass card entrance | Magnetic `"Request a Quote"` button |
| 10 | **Footer** | Ink (`#1F2F3D`) | Faint SVG molecule network | Static | Link & WhatsApp button hover |

---

## 3. How to Edit Products

1. Replace `data/products-source.xlsx` with your updated Excel product sheet (columns: `Product Name`, `Cas No`).
2. Run in PowerShell:
   ```powershell
   npm run import-products
   ```
3. This regenerates `data/products.json` (currently **622 real products** imported from Varna Chems' Excel master).
4. Also replace `/public/downloads/Varna-Chems-Product-List.pdf` and `/public/downloads/Varna-Chems-Product-List.xlsx` if you update the downloadable files.

---

## 4. TODO List (Items for Client / CEO to Supply)

- [ ] **Final Logo File:** Confirm `/public/brand/logo.png` or supply a high-res vector `.svg` version of the Varna Chems logo.
- [ ] **Hero / Facility Photos:** Confirm the 4 generated `/public/banners/banner-*.webp` files or supply real plant/R&D photography if preferred.
- [ ] **Certificates & Compliance:** Supply ISO / GMP / EHS certificates to display in the Quality & Manufacturing section.
- [ ] **Real Audited Counters:** Replace the placeholder numbers marked `TODO` in `src/data/siteContent.ts` (`QUALITY_COUNTERS`: years milestone, on-time batch delivery %).
- [ ] **Google Maps Embeds:** Supply exact Google Maps embed `<iframe>` URLs for **Registered Office** (Rohini Enclave, IDA Jeedimetla) and **Manufacturing Unit** (Phase V, IDA, Dhoolapally Road, Jeedimetla) in `src/app/contact/page.tsx`.
- [ ] **SMTP Credentials:** Add `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` to `.env.local` (or Vercel Environment Variables) for live email delivery from `/api/contact`.
