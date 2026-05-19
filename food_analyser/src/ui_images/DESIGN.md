---
name: Fresh & Organic Food Analysis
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
  on-surface-variant: '#434843'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#737973'
  outline-variant: '#c3c8c1'
  surface-tint: '#4d6453'
  primary: '#061b0e'
  on-primary: '#ffffff'
  primary-container: '#1b3022'
  on-primary-container: '#819986'
  inverse-primary: '#b4cdb8'
  secondary: '#566342'
  on-secondary: '#ffffff'
  secondary-container: '#d7e5bb'
  on-secondary-container: '#5a6745'
  tertiary: '#291100'
  on-tertiary: '#ffffff'
  tertiary-container: '#472200'
  on-tertiary-container: '#cd8143'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d0e9d4'
  primary-fixed-dim: '#b4cdb8'
  on-primary-fixed: '#0b2013'
  on-primary-fixed-variant: '#364c3c'
  secondary-fixed: '#dae8be'
  secondary-fixed-dim: '#becca3'
  on-secondary-fixed: '#141f05'
  on-secondary-fixed-variant: '#3f4b2c'
  tertiary-fixed: '#ffdcc4'
  tertiary-fixed-dim: '#ffb780'
  on-tertiary-fixed: '#2f1400'
  on-tertiary-fixed-variant: '#6f3800'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 24px
  gutter: 16px
  section-gap: 40px
  element-gap: 12px
---

## Brand & Style
The design system is rooted in the "Fresh & Organic" aesthetic, aiming to bridge the gap between scientific food analysis and the natural beauty of whole foods. The brand personality is professional yet nurturing, evoking the feeling of a high-end wellness apothecary or a premium organic market. 

The design style utilizes **Modern Minimalism** with a **Tactile** twist. It prioritizes generous whitespace to ensure the nutritional data remains legible and non-overwhelming. To prevent the interface from feeling clinical, the design incorporates soft depth, organic shapes, and a palette inspired by nature, creating an inviting environment for health-conscious users.

## Colors
The color palette is derived from the forest floor and garden harvests. 
- **Primary (Deep Forest Green):** Used for primary actions, navigation headers, and high-importance data visualizations. It conveys authority and growth.
- **Secondary (Soft Sage):** Applied to secondary buttons, background containers, and subtle highlights. It acts as a visual bridge between the dark primary and the bright background.
- **Background (Warm White/Off-white):** A cream-tinted white that reduces eye strain compared to pure white, providing a soft, paper-like canvas.
- **Accents (Earthy Brown & Carrot Orange):** The Brown is used for grounding text and borders, while the Orange serves as a functional accent for alerts, nutritional highlights (like Vitamin A content), or call-to-action flourishes.

## Typography
This design system utilizes **Plus Jakarta Sans** for its modern, friendly, and slightly rounded geometric letterforms, which perfectly complement the organic theme.

- **Headlines:** Use a bold weight to establish clear hierarchy against the vibrant imagery.
- **Body:** Set with generous line-height to ensure readability of ingredient lists and nutritional breakdowns.
- **Labels:** Use a medium or semi-bold weight in smaller sizes for data metadata (e.g., "Calories per 100g") to maintain clarity.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a focus on "breathability." 
- **Margins:** A standard 24px margin on mobile devices ensures content doesn't feel cramped.
- **Gutters:** A 16px gutter allows for clear separation between cards and data modules.
- **Rhythm:** Spacing follows an 8px base unit. Use larger gaps (40px+) between major sections to emphasize the minimalist, "fresh" feeling and to allow high-quality food photography to stand out.

## Elevation & Depth
Depth is communicated through **Ambient Shadows** and tonal layering. 
- **Shadows:** Use extremely soft, diffused shadows with a slight tint of the Primary color (#1B3022) at very low opacity (5-8%). This creates a "floating" effect for cards without looking artificial.
- **Tonal Layers:** Deep Forest Green should be used for the base navigation, while the Warm White background hosts the content cards. 
- **Interactions:** On hover or tap, elements should slightly increase their shadow spread to provide tactile feedback, simulating the physical lift of a product from a shelf.

## Shapes
The shape language is defined by significant **Roundedness**. 
- **Standard Radius:** 16px (1rem) for small components like input fields.
- **Large Radius:** 24px (1.5rem) for main content cards and image containers. 
- **Full Rounding:** Used for chips and progress bars to reinforce the "organic" feel. 
Avoid sharp 90-degree angles entirely to maintain the approachable and safe personality of the app.

## Components
- **Cards:** The primary container for food analysis. Use a white background, 24px corner radius, and an ambient shadow. Vibrant food photography should be top-aligned or used as a full-bleed header within the card.
- **Buttons:** Primary buttons use Deep Forest Green with white text and a 16px radius. Secondary buttons use Soft Sage with Forest Green text.
- **Chips:** Used for dietary tags (e.g., "Vegan," "Gluten-Free"). These should have a pill shape, using a Soft Sage background and Forest Green text.
- **Input Fields:** Use a subtle Earthy Brown border (low opacity) and a 16px radius. The background should be a slightly darker shade of the Warm White to indicate interactivity.
- **Nutritional Gauges:** Circular or semi-circular progress bars using Carrot Orange for highlights and Soft Sage for the track, providing an immediate visual pulse on food quality.
- **Photography:** All imagery must be high-saturation, macro-focused photography of fresh ingredients. Avoid stock photos with clinical white backgrounds; prefer natural, textured backgrounds.