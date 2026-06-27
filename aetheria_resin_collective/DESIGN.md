---
name: Aetheria Resin Collective
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#4d4635'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#7f7663'
  outline-variant: '#d0c5af'
  surface-tint: '#735c00'
  primary: '#735c00'
  on-primary: '#ffffff'
  primary-container: '#d4af37'
  on-primary-container: '#554300'
  inverse-primary: '#e9c349'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#615e57'
  on-tertiary: '#ffffff'
  tertiary-container: '#b7b3aa'
  on-tertiary-container: '#47453e'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffe088'
  primary-fixed-dim: '#e9c349'
  on-primary-fixed: '#241a00'
  on-primary-fixed-variant: '#574500'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e7e2d8'
  tertiary-fixed-dim: '#cac6bd'
  on-tertiary-fixed: '#1d1c16'
  on-tertiary-fixed-variant: '#494740'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The brand personality is curated, artisanal, and sophisticated. It targets discerning collectors who view resin art not just as decor, but as a preservation of memory and a statement of luxury. The UI must evoke a sense of calm, timeless elegance, and "quiet luxury."

The design style is a hybrid of **Minimalism** and **Glassmorphism**. It utilizes heavy whitespace to allow the intricate details of the resin art to breathe, paired with translucent, frosted-glass layers that mimic the material properties of resin itself. This creates a tactile, multi-dimensional experience that feels premium and world-class.

Key visual principles:
- **Atmospheric Clarity:** Using depth and blur to focus attention on featured pieces.
- **Artisanal Precision:** Every border, transition, and typographic choice must feel intentional and polished.
- **Organic Flow:** Motion should be fluid and ease-driven, mirroring the liquid nature of the medium.

## Colors

The palette is anchored in warm, editorial neutrals that provide a high-end "gallery wall" backdrop. 

- **Primary (Gold):** Used sparingly for call-to-actions, price highlights, and premium iconography. It represents the "finishing touch" found in high-quality resin work.
- **Secondary (Deep Charcoal):** Used for all primary text and structural lines to ensure maximum legibility and a grounded, professional feel.
- **Tertiary (Beige):** Acts as a secondary surface color to create subtle depth between sections and card backgrounds.
- **Neutral (Cream):** The primary canvas color, chosen for its warmth compared to clinical pure white.

Glassmorphism elements should use the `background_glass` token with a `backdrop-filter: blur(12px)` to maintain an airy, ethereal feel.

## Typography

The typography strategy relies on the contrast between the historic, elegant serifs of **Playfair Display** and the clinical, modern efficiency of **Inter**. 

Headlines should be treated like editorial titles—generous leading and tight letter-spacing for large sizes. **Inter** is reserved for functional text to ensure the platform feels like a high-tech marketplace despite its artisanal soul. 

The `label-caps` style is critical for categorizing art pieces (e.g., "FLORAL PRESERVATION") to provide a structured, organized feel.

## Layout & Spacing

This design system utilizes a **Fixed Grid** model for desktop to maintain the "boutique" feel, centering content within a 1280px container. 

- **Vertical Rhythm:** A strict 8px base unit is used. Section gaps are intentionally large (`section-gap`) to separate different art collections, mimicking the walk through a gallery.
- **Grid:** A 12-column grid is used for desktop. For the shop grid, a 3-column or 2-column layout is preferred to ensure product images are large enough to show resin texture.
- **Mobile:** Transitions to a fluid 2-column grid with reduced margins. Padding within cards and glass elements should remain generous to maintain the premium aesthetic.

## Elevation & Depth

Depth is conveyed through **Backdrop Blurs** and **Ambient Shadows** rather than stark borders.

1.  **Level 0 (Base):** The Cream background.
2.  **Level 1 (Floating Cards):** Uses a very soft, diffused shadow (`0px 10px 30px rgba(26, 26, 26, 0.05)`) and a 1px Gold-tinted subtle border.
3.  **Level 2 (Glass Overlays):** Used for navigation bars and product detail modals. These utilize `backdrop-filter: blur(16px)` and a semi-transparent Cream fill.

Avoid heavy black shadows. All shadows should be tinted with a hint of the Deep Charcoal color at very low opacity to keep the UI looking "expensive."

## Shapes

The shape language is **Soft**. While "Rounded" (0.5rem) can feel too playful/bubbly, and "Sharp" can feel too aggressive, the **Soft** setting (0.25rem) provides a tailored, architectural look.

- **Primary Buttons:** Subtle 4px radius.
- **Product Images:** Should always have a 4px radius to soften the edges of the photography.
- **Search Inputs:** Should follow the same 4px radius to maintain a consistent language.
- **Iconography:** Use light-stroke (1.5px) linear icons with slightly rounded terminals.

## Components

### Buttons
- **Primary:** Deep Charcoal background, Gold text, 4px radius. On hover, background shifts to Gold with Cream text.
- **Secondary (Ghost):** 1px border of Deep Charcoal, transparent background. High-end, minimal feel.

### Cards (Product)
- No visible borders on the card itself.
- Image takes precedence, followed by a `label-caps` category, then the `headline-sm` product name.
- Price is always in Gold.

### Navigation
- A sticky header using the Glassmorphism style. 
- Links are in `label-caps` with a 2px Gold underline animation on hover.

### Input Fields
- Underline-only or very subtle Beige backgrounds. 
- Focus state should be a 1px Gold underline.

### Chips/Tags
- Beige background with Deep Charcoal text. Use for material types (e.g., "Dried Petals", "Gold Flakes").