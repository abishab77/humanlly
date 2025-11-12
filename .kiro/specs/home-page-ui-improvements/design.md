# Design Document: Home Page UI Improvements

## Overview

This design document outlines the technical approach for implementing seven UI/UX improvements to the Humanlly website home page. The changes focus on visual refinement, improved accessibility, and enhanced user experience while maintaining the existing React/TypeScript architecture and Tailwind CSS design system.

## Architecture

### Component Structure

The implementation will modify the following existing components:

```
src/
├── components/
│   ├── home/
│   │   ├── Hero.tsx              (Requirement 1)
│   │   ├── WhatWeDo.tsx          (Requirements 2, 4)
│   │   └── About.tsx             (Requirement 3)
│   ├── Footer.tsx                (Requirement 5)
│   ├── CatalogDownload.tsx       (Requirement 7)
│   └── ui/
│       └── button.tsx            (Requirement 6)
├── index.css                     (Requirement 2)
└── data/
    └── content.ts                (Requirement 4)
```

### Technology Stack

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS utilities
- **Routing**: React Router v6
- **State Management**: React hooks (useState)
- **Build Tool**: Vite

## Components and Interfaces

### 1. Hero Section Background Opacity (Requirement 1)

**Component**: `src/components/home/Hero.tsx`

**Current Implementation**:
```tsx
<div className="absolute inset-0 bg-navy/60"></div>
```

**Design Change**:
- Reduce the overlay opacity from `60` to `40` (bg-navy/40)
- This will make the background image more visible while maintaining text readability
- The hero text already has sufficient contrast with white text on the overlay

**Rationale**: A lighter overlay (40% instead of 60%) will allow more of the hero-fabric.jpg image to show through, creating a more visually appealing hero section while the white text remains clearly readable.

### 2. What We Do Section Scrollbar (Requirement 2)

**Component**: `src/components/home/WhatWeDo.tsx`
**Stylesheet**: `src/index.css`

**Current Implementation**:
- Scrollbar height: `6px`
- Navigation hint text: `"← Scroll to see more →"`

**Design Changes**:

a) **CSS Modifications** (src/index.css):
```css
.custom-scrollbar::-webkit-scrollbar {
  height: 10px;  /* Increased from 6px */
  width: 4px;    /* Reduced width for vertical scrollbars */
}
```

b) **Component Modification** (WhatWeDo.tsx):
- Remove the entire navigation hint div:
```tsx
{/* Remove this section */}
<div className="text-center mt-8 text-sm text-muted-foreground">
  ← Scroll to see more →
</div>
```

**Rationale**: A taller scrollbar (10px) is easier to grab and interact with, especially on touch devices. Reducing the width makes vertical scrollbars less intrusive. Removing the hint text creates a cleaner interface as the scrollbar itself is sufficient visual indication.

### 3. India's Most Trusted Section Spacing (Requirement 3)

**Component**: `src/components/home/About.tsx`

**Current Implementation**:
```tsx
<section className="py-24 bg-background">
```

**Design Change**:
- Reduce bottom padding: Change from `py-24` to `pt-24 pb-16`
- This maintains the top spacing while reducing the bottom gap

**Rationale**: The `py-24` class applies 6rem (96px) padding to both top and bottom. By using `pt-24 pb-16`, we maintain the generous top spacing while reducing bottom padding to 4rem (64px), creating better visual flow to the next section.

### 4. Healthcare Card Image Link (Requirement 4)

**Component**: `src/components/home/WhatWeDo.tsx`
**Data Source**: `src/data/content.ts`

**Current Implementation**:
```tsx
import corporateImage from "@/assets/corporate-collection.jpg";
import sportImage from "@/assets/schoolsports.jpg";
import streethoodie from "@/assets/streethoodies.jpg";
import casualImage from "@/assets/casual-collection.jpg";

const serviceImages = [corporateImage, sportImage, streethoodie, casualImage];
```

**Design Change**:
- Import healthcare image: `import healthcareImage from "@/assets/healthcare.jpg";`
- Update serviceImages array: `[corporateImage, sportImage, streethoodie, healthcareImage]`
- The fourth card (index 3) corresponds to "Healthcare & Hospitality" service

**Rationale**: The services array in content.ts has four items in order: Corporate Uniforms, School & Sports, Streetwear & Hoodies, Healthcare & Hospitality. The image array should match this order, with healthcare.jpg as the fourth image.

### 5. Footer Logo Integration (Requirement 5)

**Component**: `src/components/Footer.tsx`

**Current Implementation**:
```tsx
<h3 className="text-2xl font-serif font-bold mb-4">{companyInfo.name}</h3>
```

**Design Change**:
```tsx
<img 
  src="/src/assets/Humally logo-blue-yellow.png" 
  alt="Humanlly" 
  className="h-12 mb-4"
/>
```

**Rationale**: Replace the text heading with the logo image. The `h-12` class (3rem/48px) provides appropriate sizing for footer branding. The logo file "Humally logo-blue-yellow.png" matches the site's color scheme (navy blue and yellow).

**Alternative Approach**: Import the logo as a module for better build optimization:
```tsx
import logo from "@/assets/Humally logo-blue-yellow.png";
<img src={logo} alt="Humanlly" className="h-12 mb-4" />
```

### 6. View All Button Hover State (Requirement 6)

**Component**: `src/components/ui/button.tsx` (if custom) or inline styles

**Current Implementation**: 
The "View All" buttons likely use the Button component with variant="outline":
```tsx
<Button variant="outline" className="...">View All</Button>
```

**Design Change**:
Add a custom hover class that changes only the border color to the footer/primary color:
```tsx
<Button 
  variant="outline" 
  className="hover:border-primary transition-colors"
>
  View All
</Button>
```

**Rationale**: The primary color (--primary: 258 42% 33%) is the navy blue used in the footer. Using `hover:border-primary` will change only the border color on hover while maintaining the existing background and text colors. The `transition-colors` class ensures smooth animation.

**Implementation Note**: This change should be applied to all instances of "View All" buttons, which may appear in:
- Collections page
- Blog preview section
- Product category sections

### 7. Catalog Download Modal Content Update (Requirement 7)

**Component**: `src/components/CatalogDownload.tsx`

**Current Implementation**:
```tsx
<div className="mb-6">
  <div className="inline-flex items-center justify-center ...">
    <Download className="w-8 h-8 text-primary" />
  </div>
  <h2 className="text-2xl font-serif font-bold text-primary mb-2">
    Download Our Catalog
  </h2>
  <p className="text-muted-foreground">
    Enter your email to receive our latest product catalog
  </p>
</div>

{/* Footer Note */}
<p className="text-xs text-muted-foreground mt-4 text-center">
  We respect your privacy. Your email will only be used to send the catalog.
</p>
```

**Design Changes**:

a) **Center all content**: Add `text-center` to the header div (already present)

b) **Update footer text**:
```tsx
<p className="text-xs text-muted-foreground mt-4 text-center">
  By downloading, you agree to our <a href="/terms" className="underline hover:text-primary">Terms and Conditions</a>.
</p>
```

**Rationale**: The new text is more concise and includes a link to terms and conditions, which is standard practice for form submissions. The centered alignment creates better visual balance in the modal.

## Data Models

### Service Image Mapping

The service images array must maintain the following order to match the services data:

```typescript
// Order must match services array in content.ts
const serviceImages = [
  corporateImage,    // 0: Corporate Uniforms
  sportImage,        // 1: School & Sports Uniforms  
  streethoodie,      // 2: Streetwear & Hoodies
  healthcareImage    // 3: Healthcare & Hospitality
];
```

## Error Handling

### Image Loading

For the healthcare image and footer logo:
- Ensure images exist in the assets directory before deployment
- Add alt text for accessibility
- Consider adding error boundaries or fallback images if image fails to load

### Responsive Considerations

- Logo in footer should scale appropriately on mobile devices
- Scrollbar height increase should not negatively impact mobile experience
- Modal centering should work across all viewport sizes

## Testing Strategy

### Visual Regression Testing

1. **Hero Section**: Verify background image visibility at different viewport sizes
2. **Scrollbar**: Test horizontal scrolling on desktop, tablet, and mobile
3. **Spacing**: Measure spacing between sections to ensure consistency
4. **Healthcare Image**: Verify correct image displays with proper aspect ratio
5. **Footer Logo**: Check logo rendering and sizing across devices
6. **Button Hover**: Test hover states on all View All buttons
7. **Modal**: Verify centered content and updated text

### Browser Compatibility

Test changes across:
- Chrome/Edge (Chromium)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Testing

- Verify scrollbar is keyboard accessible
- Ensure logo has proper alt text
- Check color contrast ratios remain WCAG compliant
- Test modal keyboard navigation and focus management

### Manual Testing Checklist

- [ ] Hero background opacity allows image to show through while maintaining text readability
- [ ] Horizontal scrollbar in What We Do section is taller and easier to interact with
- [ ] Scrollbar width is reduced for a more subtle appearance
- [ ] "Scroll to see more" text is removed
- [ ] Spacing below India's Most Trusted section is reduced and consistent
- [ ] Healthcare card displays healthcare.jpg image
- [ ] Footer displays logo instead of text
- [ ] Logo is appropriately sized and doesn't break layout
- [ ] View All buttons show border color change on hover
- [ ] Catalog modal content is centered
- [ ] Terms and conditions text appears in modal footer
- [ ] All changes work responsively across device sizes

## Implementation Notes

### CSS Custom Properties

The design leverages existing CSS custom properties:
- `--primary`: Used for footer color and button hover states
- `--muted`: Used for scrollbar track
- Custom scrollbar utilities already defined in index.css

### Tailwind Classes

Key Tailwind utilities used:
- Opacity: `/40`, `/60` (e.g., `bg-navy/40`)
- Padding: `py-24`, `pt-24`, `pb-16`
- Height: `h-12` (for logo)
- Hover: `hover:border-primary`
- Transitions: `transition-colors`

### File Paths

Ensure correct asset imports:
- Healthcare image: `@/assets/healthcare.jpg`
- Logo: `@/assets/Humally logo-blue-yellow.png`

Note: The logo filename has a space which may need to be handled carefully in imports or renamed to `humanlly-logo-blue-yellow.png` for better compatibility.

## Performance Considerations

- Image optimization: Ensure healthcare.jpg and logo PNG are optimized for web
- CSS changes are minimal and won't impact performance
- No new dependencies required
- Changes don't affect bundle size significantly

## Deployment Checklist

- [ ] Verify all asset files exist in correct locations
- [ ] Test on staging environment
- [ ] Run build process to check for TypeScript errors
- [ ] Verify no console errors in browser
- [ ] Test responsive behavior
- [ ] Clear CDN cache if applicable
- [ ] Monitor for any user-reported issues post-deployment
