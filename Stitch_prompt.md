# Personal Website Wireframe Prompt

## Project Overview
Create wireframes for a minimalist personal portfolio website for a Product Manager. The design should communicate professionalism, product thinking capabilities, and project execution excellence. Target audience: HR professionals, business leaders, and design/development managers.

## Design System Reference
**Style**: Minimalist Monochrome (pure black & white, editorial luxury aesthetic)
- **Colors**: Pure black (#000000) and white (#FFFFFF) only. No grays for primary elements.
- **Typography**: Serif for headlines (large, bold, dramatic), clean sans-serif for body text
- **Corners**: Sharp 90-degree angles everywhere (0px border-radius)
- **Borders**: Prominent black lines (1-4px) for structure and emphasis
- **Shadows**: None. Depth created through contrast, borders, and negative space
- **Textures**: Subtle line patterns and grids (very low opacity: 0.01-0.03)

---

## Site Structure

### Navigation Architecture
- **Navigation Position**: Fixed header at top, floating/sticky (appears on scroll up)
- **Navigation Items**: Home | About | Projects | Contact
- **Logo**: Text-based minimal logo with iconic thinking-related symbol (left aligned)
- **Menu Toggle**: Minimal burger icon for mobile (right aligned)
- **Transition**: Seamless page transitions without jump (smooth scroll or single-page app)

---

## Page Layouts

### 1. Home Page (Hero Section)

**Header/Navigation Bar**
- Minimal text logo + thinking-focused icon (left)
- Navigation menu items (right): "About Me" | "Portfolio" | "Contact"
- Black borders: thin line separating header from content

**Hero Section (Above the Fold)**
- Large white space with dramatic black typography
- Bold headline/slogan: "Hi, I'm Pyrrho" (oversized serif, 8xl-9xl size)
- Optional subtitle: Brief one-liner about product philosophy
- Visual element: Thick horizontal black rule with small bordered square as decorative accent
- Clean layout with generous margins

**Entry Points (Below Hero)**
- Three clear call-to-action zones:
  1. "About Me" - Brief teaser about background
  2. "Portfolio" - Featured project preview
  3. "Contact" - Quick contact prompt
- Each zone separated by thin black borders or horizontal rules
- Minimal hover effects: border thickening or color inversion

---

### 2. About Me Page

**Personal Photo Section**
- Professional portrait or black & white photo
- Positioned prominently with thick black border frame
- Image layout: Large format, not circular (rectangular/square)

**Elevator Pitch**
- 3-5 sentences summarizing core product capabilities and industry experience
- Large readable text (xl-2xl size)
- Serif typography for emphasis on key phrases

**Methodology & Values**
- Section title: "How I Approach Product Design"
- Bullet points or short paragraphs explaining product philosophy
- What type of products can you build? What's your thinking process?
- Clean list format with generous spacing

**Resume Download**
- Minimal download button: "Download Resume (PDF)"
- Black button with white text (primary CTA style)
- Clear visual hierarchy

---

### 3. Projects/Portfolio Page

**Project Grid Layout**
- Grid view: Large image thumbnails in grid format (2-3 columns on desktop)
- OR List view: Text-heavy list with hover-triggered image reveals
- Each project card contains:
  - Project title (bold serif)
  - Brief description (1-2 lines)
  - Bordered thumbnail area (no actual images in wireframe - use placeholder boxes)
  - Black borders framing each card

**Hover State**
- Border thickens on hover (2px → 4px)
- Optional: Card inverts (black background, white text)

**Project Detail Page Structure**

When clicking a project, transition to detailed view:

1. **Project Header**
   - Project title (large serif, 5xl-6xl)
   - Project goals and objectives (2-3 sentences)
   - Thick horizontal rule separator

2. **Role & Challenge**
   - "My Role" section with bullet points
   - "The Challenge" section describing problem space
   - Side-by-side layout or stacked layout for mobile

3. **Product Details**
   - "Product Approach & Key Insights" subsection
   - Visual placeholders for deliverables (labeled boxes):
     - [Wireframes placeholder]
     - [PRD Document placeholder]
     - [Data Dashboard placeholder]
     - [High-fidelity Mockup placeholder]
   - Each placeholder: Rectangle with black border, label text inside
   - Grid layout with proper spacing

4. **Business Outcomes & Reflection**
   - Metrics or results achieved
   - Personal learnings and insights
   - Pull-quote style formatting for key takeaways (large italic serif)

---

### 4. Contact Page

**Contact Form (Minimal Design)**
- Clean form fields with bottom-border-only style (2px black)
- Fields: Name, Email, Message
- No field backgrounds, just underlines
- Focus state: Border thickens (2px → 4px)

**Contact Methods**
- Email address (with mailto link)
- WeChat QR code placeholder (labeled box)
- GitHub link
- Xiaohongshu (Little Red Book) link
- Social icons: Simple outlined circles with black stroke

**Layout**
- Form on left, contact methods on right (desktop)
- Stacked vertically on mobile
- Horizontal rule separator between sections

---

## Visual Design Guidelines

### Layout Principles
- **Container**: Max-width 1152px (72rem), centered
- **Vertical spacing**: Generous padding (py-24 to py-40)
- **Section separators**: Thick horizontal black rules (4-8px) between major sections
- **Grid system**: 12-column base for precise alignment

### Typography Hierarchy
- **Display headlines**: 8xl-9xl (128-160px) - Hero statements
- **Page titles**: 5xl-6xl (56-72px) - Section headers
- **Section titles**: 3xl-4xl (32-40px) - Subsections
- **Body text**: base-lg (16-18px) - Readable paragraphs
- **Metadata/labels**: xs-sm (12-14px) - Uppercase, wide tracking

### Texture & Pattern Application
- **Global background**: Horizontal line pattern (4px spacing, 0.015 opacity)
- **Project detail sections**: Grid pattern (40px squares, 0.015 opacity)
- **Inverted sections**: Vertical line pattern on black backgrounds (0.03 opacity)
- **Noise texture**: Subtle paper-like quality globally (0.02 opacity)

### Image Placeholders (No Actual Images)
- Rectangle boxes with black borders
- Label text inside: "[Profile Photo]", "[Project Thumbnail]", "[Wireframe Example]", etc.
- Maintain aspect ratios: 16:9 for project images, 1:1 or 4:5 for portrait

---

## Interaction & Animation

### Page Load Animation
- Fade-in effect for main content (Fade-in)
- Staggered element entrance (elements appear sequentially with slight delay)

### Scroll Effects
- Smooth scrolling (Smooth Scrolling)
- Optional subtle parallax for large image placeholders (slight scale shift)

### Hover Effects
- Project cards: Border thickens (2px → 4px), instant transition (100ms)
- Buttons: Full color inversion (black → white bg, white → black text)
- Links: Underline appears or border thickens
- Image placeholders: Subtle scale-up (102-105%)

### Focus States (Accessibility)
- Buttons: 3px solid black outline, 3px offset
- Form inputs: Border thickens from 2px to 4px (bottom only)
- Links: Border appears/thickens on focus-visible

---

## Color Specifications

### Primary Palette
- Background: `#FFFFFF` (pure white)
- Foreground: `#000000` (pure black)
- Muted background: `#F5F5F5` (off-white, subtle backgrounds only)
- Secondary text: `#525252` (dark gray, secondary information only)

### Accent Strategy
- Black IS the accent color
- Emphasis through color inversion (black bg + white text)
- No blue, no gradients, no additional colors

### Border Colors
- Primary borders: `#000000` (1-4px weight variations)
- Subtle dividers: `#E5E5E5` (1px hairlines only)

---

## Responsive Strategy

### Desktop (1024px+)
- Multi-column layouts (2-3 columns for project grid)
- Side-by-side content sections
- Larger typography scale (use 8xl-9xl headlines)

### Tablet (768px-1023px)
- 2-column grid layouts
- Reduced headline sizes (6xl-7xl)
- Maintain generous spacing

### Mobile (320px-767px)
- Single column stacked layout
- Headlines scale down (4xl-5xl for hero)
- Full-width horizontal rules
- Hamburger menu for navigation
- Touch targets: minimum 44px × 44px

---

## Key Differentiators

1. **No Color Accents**: Strictly black and white (no blue, no purple, no brand colors)
2. **Editorial Feel**: Typography-driven design, not icon-heavy
3. **Sharp Geometry**: Zero rounded corners anywhere
4. **Line-Based Structure**: Borders and rules define hierarchy, not shadows
5. **Dramatic Scale**: Oversized typography creates visual impact
6. **Inverted Sections**: Use black backgrounds sparingly for emphasis
7. **Minimal Animation**: Instant state changes (100ms max), no bouncy effects
8. **Texture Layers**: Subtle patterns prevent flatness (must be barely visible)

---

## Content Placeholder Guidelines

### Text Content
- Use "Lorem ipsum" or descriptive labels
- Example headlines: "Hi, I'm Pyrrho", "Product Manager & Strategic Thinker"
- Example body: [3-5 sentences about product experience]

### Image Content
- NO actual photos or illustrations
- Use labeled boxes: "[Profile Photo - 400x500px]"
- Use labeled boxes: "[Project Hero Image - 1200x675px]"
- Use labeled boxes: "[Wireframe Screenshot - 800x600px]"

### Icon Placeholders
- Simple outlined circles or squares
- Label inside: "[LinkedIn]", "[GitHub]", "[Email]"

---

## Wireframe Deliverable Requirements

**Format**: High-fidelity wireframe (detailed layout, no actual content)
**Fidelity**: Desktop and mobile views for each major page
**Annotations**: Label key sections, spacing values, interaction notes
**Style**: Clean black lines on white background (true wireframe aesthetic)

**Pages to Include**:
1. Home page (with navigation + hero + entry points)
2. About Me page (full layout)
3. Projects grid/list page
4. Single project detail page
5. Contact page

**Optional**: Include hover state variants and mobile responsive breakpoints

---

## Success Criteria

The wireframe should feel like:
- A high-end editorial magazine layout
- A modern art gallery website
- A luxury brand's portfolio site
- Confident, sophisticated, and uncompromising

The wireframe should NOT feel like:
- A generic tech startup template
- A colorful creative portfolio
- A friendly, rounded, approachable design
- Something that needs "a pop of color"

---

## Additional Notes

- Prioritize whitespace and breathing room
- Typography is the hero—let words dominate visually
- Structure through lines, not boxes
- Maintain editorial sophistication
- Every element should have a purpose
- When in doubt, remove rather than add
