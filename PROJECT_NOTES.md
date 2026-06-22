# மல்லிகை அழகு நிலையம் (Mallikai Beauty Salon) - Website Implementation

## Overview
A premium, bilingual (Tamil/English) marketing website for a traditional beauty salon in Chennai, built with modern web technologies while respecting cultural aesthetics.

## Design System

### Color Palette
- **Primary**: #8B6F5C (Warm Taupe) - 60% usage for backgrounds and large surfaces
- **Secondary**: #F9F5F0 (Soft Cream) - 30% for cards and alternate sections
- **Accent**: #C17B68 (Rose Gold/Terracotta) - 10% for CTAs and highlights
- **Background**: #FFFCF8 (Warm Off-White) - Main page background
- **Surface**: #F9F5F0 (Card backgrounds, footer)
- **Text**: #2D2520 (Deep Brown) - Body text with AA contrast
- **Text Muted**: #6B5D54 (Muted Taupe) - Captions and labels
- **Border**: #E8DED2 (Soft Beige) - Borders and dividers

### Typography
- **Headings**: Cormorant Garamond (600/700) - Elegant serif for traditional sophistication
- **Body**: Nunito (400/500/600) - Warm, friendly, highly readable
- **Tamil**: Noto Sans Tamil (400/500/600) - Excellent Tamil language support
- **Scale**: Responsive from mobile (text-base) to desktop (text-5xl/7xl)

### Spacing & Shape
- Section padding: py-16 md:py-24
- Container: max-w-7xl with px-6 md:px-12
- Card radius: rounded-3xl (soft, welcoming)
- Button radius: rounded-full (pill shape)
- Shadow: Warm-toned shadows using primary color with opacity

## Page Structure

### 1. Header (Fixed Navigation)
- Sticky header with scroll-based background change
- Desktop navigation with Tamil and English labels
- Mobile hamburger menu
- Prominent CTA button for phone calls

### 2. Hero Section
- Full-height asymmetric layout (55/45 split)
- Gradient background with decorative blur elements
- Badge, headline (bilingual), subtext, dual CTAs
- High-quality image with aspect ratio control
- Floating stats card for social proof

### 3. Services Section
- 5-card grid (responsive: 1/2/3 columns)
- Each card features:
  - Lucide-react icon
  - Bilingual headings
  - Detailed descriptions
  - Pricing information
- Hover effects: lift and shadow enhancement

### 4. Gallery Section
- Bento-style grid layout
- 6 transformation images
- Hover overlays with category labels
- Responsive masonry effect (some cards span 2 rows)

### 5. Testimonials Section
- 3-column testimonial cards
- Client photos from Unsplash
- 5-star ratings
- Bilingual testimonials
- Trust badge with aggregate review stats

### 6. About Section
- 2-column layout: image + content
- Floating badge overlay on image
- 4-stat grid showing key metrics
- Bilingual content throughout

### 7. Contact Section
- 2-column layout: form + contact details
- Functional contact form with validation
- Contact cards with icons:
  - Address with map pin
  - Phone numbers (landline + WhatsApp)
  - Email
  - Business hours
- Form includes service selection dropdown

### 8. Footer
- 4-column grid (brand, quick links, services, contact/social)
- Social media links (Facebook, Instagram, WhatsApp)
- Copyright notice in both languages

## Key Features

### Accessibility
- Semantic HTML5 elements (header, nav, main, section, footer)
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text on all images
- ARIA labels on icon-only buttons
- Sufficient color contrast (AA minimum)
- Focus-visible states on interactive elements

### Performance
- Lazy-load images via Unsplash CDN with optimized parameters
- CSS animations using transform/opacity for GPU acceleration
- Intersection Observer for scroll-triggered animations
- Minimal dependencies (only lucide-react for icons)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Fluid typography with clamp() functions
- Touch-friendly tap targets (min 44x44px)
- Collapsible mobile menu

### Bilingual Content
- All content stored in typed TypeScript object (siteContent.ts)
- Tamil primary, English secondary throughout
- Proper font loading for Tamil script
- No runtime translation - all content pre-defined

### Animations
- Fade-in-up on scroll for all sections
- Staggered delays on card grids
- Smooth scroll behavior
- Hover effects: scale, translateY, shadow changes
- Left/right animations for hero content

## Technical Stack
- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: lucide-react
- **Fonts**: Google Fonts (Cormorant Garamond, Nunito, Noto Sans Tamil)
- **Images**: Unsplash CDN

## File Structure
```
src/
├── components/
│   ├── Header.tsx
│   ├── HeroSection.tsx
│   ├── ServicesSection.tsx
│   ├── GallerySection.tsx
│   ├── TestimonialsSection.tsx
│   ├── AboutSection.tsx
│   ├── ContactSection.tsx
│   ├── Footer.tsx
│   └── index.ts
├── lib/
│   └── siteContent.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Build & Deploy
```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox
- CSS Custom Properties
- Intersection Observer API

## Future Enhancements
- Online booking system integration
- Before/after image slider
- Google Maps embed
- Multi-language switcher (if expanding beyond Tamil/English)
- Blog/tips section
- Client portal for appointment management
