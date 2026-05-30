---
name: Editorial Wireframe System
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f1f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e1dfdf'
  on-secondary-container: '#626262'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1a1c1c'
  on-tertiary-container: '#838484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e4e2e2'
  secondary-fixed-dim: '#c7c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#464747'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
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
    lineHeight: '1.0'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  container-max: 1280px
  gutter: 32px
  margin-desktop: 64px
  margin-mobile: 24px
  stack-xl: 120px
  stack-lg: 80px
  stack-md: 40px
  stack-sm: 20px
---

## Brand & Style

This design system is anchored in the concept of "The Curator." It treats Product Management as a discipline of clarity, intentionality, and narrative. Drawing heavy influence from high-end editorial houses and minimalist fashion ateliers, the visual language prioritizes negative space and structural rhythm over decorative elements.

The aesthetic is **Minimalist and Editorial**. It utilizes a stark, high-contrast palette to remove distractions, forcing the viewer to focus on the hierarchy of information and the strength of the case study content. The emotional response is one of authority, sophistication, and quiet confidence—positioning the PM as an architect of ideas rather than just a feature builder.

## Colors

The color strategy is strictly monochromatic, designed to function as a sophisticated wireframe that can either stand alone or support high-quality project imagery.

- **Primary (#000000):** Used for headlines, primary actions, and structural borders. It represents the "ink" on the page.
- **Secondary (#666666):** A deep charcoal used for sub-headlines, captions, and secondary metadata to create a softer hierarchy.
- **Tertiary (#E5E5E5):** Used for structural dividers and subtle borders that define sections without interrupting the flow.
- **Neutral (#F5F5F5):** The surface color for secondary containers, tags, or "placeholder" regions to differentiate them from the pure white background.

The background must always remain **Pure White (#FFFFFF)** to maintain the editorial "openness."

## Typography

Typography is the primary vehicle for the brand’s personality. The system pairs a dramatic, high-contrast serif with a utilitarian sans-serif.

- **Serif (Playfair Display):** Used for Display and Headline roles. It should be typeset with tight letter-spacing in larger sizes to mimic premium print layouts.
- **Sans-Serif (Inter):** Used for all functional text, body copy, and navigation. It provides a technical, precise counterpoint to the romanticism of the serif.

**Styling Note:** For "Label-Caps," always use all-caps with generous letter-spacing (10%) to denote section headers or metadata categories.

## Layout & Spacing

This design system utilizes a **12-column fixed grid** for desktop, centered within the viewport. The layout philosophy is "The Gallery Wall"—placing elements with significant breathing room to denote importance.

- **Desktop (1280px+):** 12 columns, 32px gutters, minimum 64px side margins.
- **Tablet (768px - 1279px):** 8 columns, 24px gutters, 40px side margins.
- **Mobile (< 767px):** 4 columns, 16px gutters, 24px side margins.

Vertical rhythm is critical. Use `stack-xl` (120px) to separate major case study sections. Large images or placeholders should often span 8 or 12 columns to maintain a cinematic feel.

## Elevation & Depth

In keeping with the minimalist editorial aesthetic, this design system avoids shadows entirely. Depth is achieved through **low-contrast outlines** and **tonal layering**.

- **Surfaces:** All main surfaces are flat. 
- **Borders:** Use 1px solid lines (#E5E5E5 or #000000) to define boundaries. 
- **Tiers:** A sense of "stacking" is created by placing #F5F5F5 containers on top of #FFFFFF backgrounds. 
- **Interactive States:** Instead of elevation, use "Inversion." For example, a white button with a black border becomes solid black on hover.

## Shapes

The shape language is **Sharp (0px)**. To maintain the architectural and "grid-bound" feel, there are no rounded corners in the design system. Every container, button, and image placeholder must have 90-degree angles. This reinforces the "technical drawing" or "lookbook" aesthetic.

## Components

### Buttons
- **Primary:** Solid black background, white text (Inter, Bold, 14px), 0px radius. Heavy padding (16px top/bottom, 32px left/right).
- **Secondary:** 1px solid black border, black text, white background. 

### Placeholders
- Use 1px solid #E5E5E5 borders.
- Inside the placeholder, center-align a `label-caps` text string: `[DESCRIPTION_OF_ASSET]`.
- For PM artifacts (e.g., roadmap, PRD), use a #F5F5F5 fill to distinguish them from standard image placeholders.

### Input Fields
- Form labels use `label-caps`. 
- Input areas are defined by a 1px solid black bottom border only (Underline style), or a full rectangular stroke with 0px radius.

### Cards & Lists
- **Case Study Cards:** Full-width or 6-column width. No shadows. Use a 1px top border to separate items in a list, creating a "table-of-contents" feel.
- **Tags/Chips:** Simple 1px solid #E5E5E5 border, no background, `label-sm` text.

### Navigation
- Global navigation should be a simple horizontal list at the top or a vertical "Sidebar" on the left, aligned strictly to the 12-column grid margins. Use `label-caps` for all nav items.