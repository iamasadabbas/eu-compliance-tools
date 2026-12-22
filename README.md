# GPSR LabelCraft

Free browser tool that helps small sellers make the product safety labels the EU's General Product Safety Regulation (2023/988) asks for. Live at [eu-compliance-tools.vercel.app](https://eu-compliance-tools.vercel.app).

A seller fills in the manufacturer, the EU responsible person, the product and the destination countries. The tool builds the label as they type, translates the standard warnings, and shows which required fields are still missing.

## What it does

- Exports labels as PDF for thermal printers, as PNG for marketplace listings, or as text to copy
- Adds symbols such as CE and WEEE, and a QR code that links to the technical file
- Starts from templates for jewellery, candles, toys, cosmetics, apparel and electronics
- Has pages in English, German, French and Spanish
- Includes a second generator for accessibility statements (BFSG / European Accessibility Act)

Everything runs in the browser. Product and company details are never uploaded.

The tool helps with formatting and translation. It is not legal advice, and sellers remain responsible for their own compliance.

## Run it locally

```bash
npm install
npm run dev               # http://localhost:3000
```

No environment variables are needed.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, jsPDF, html-to-image and qrcode.react.

## Where things are

| Path | Contents |
|---|---|
| `src/components/GpsrGenerator.tsx` | The label form |
| `src/components/LabelPreviewAndExport.tsx` | Live preview, PDF and PNG export |
| `src/data/translations.ts` | Warning phrases by country |
| `src/data/presets.ts` | Industry templates |
| `src/middleware.ts` | Sets the page language for each locale |
