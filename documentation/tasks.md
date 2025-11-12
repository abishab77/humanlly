# Implementation Plan

- [ ] 1. Update Hero section background opacity
  - Modify the Hero.tsx component to reduce the overlay opacity from bg-navy/60 to bg-navy/40
  - Verify text readability remains optimal with the lighter overlay
  - _Requirements: 1.1, 1.2, 1.3_

- [ ] 2. Enhance What We Do section scrollbar and remove navigation hint
  - [ ] 2.1 Update scrollbar styling in index.css
    - Increase scrollbar height from 6px to 10px for better accessibility
    - Reduce scrollbar width to 4px for a more subtle appearance
    - _Requirements: 2.1, 2.2, 2.4_
  
  - [ ] 2.2 Remove scroll navigation hint text
    - Delete the "← Scroll to see more →" text div from WhatWeDo.tsx component
    - _Requirements: 2.3_

- [ ] 3. Reduce spacing below India's Most Trusted section
  - Change the About.tsx section padding from py-24 to pt-24 pb-16
  - Verify consistent spacing with the subsequent section
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 4. Link healthcare image to Healthcare card
  - Import healthcare.jpg image in WhatWeDo.tsx component
  - Update the serviceImages array to use healthcareImage as the fourth element
  - Verify the image displays correctly with existing card styling
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 5. Add company logo to Footer
  - Import the Humanlly logo image (Humally logo-blue-yellow.png) in Footer.tsx
  - Replace the text heading with an img element displaying the logo
  - Set appropriate height (h-12) and maintain existing spacing
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 6. Update View All button hover states
  - Add hover:border-primary class to View All button components
  - Ensure only border color changes on hover, maintaining background and text colors
  - Apply changes consistently across all View All button instances
  - _Requirements: 6.1, 6.2, 6.3_

- [ ] 7. Update Catalog Download modal content
  - [ ] 7.1 Center-align modal content
    - Verify all content within the modal is center-aligned
    - _Requirements: 7.1_
  
  - [ ] 7.2 Update footer text with terms and conditions
    - Remove the privacy text "Your email will only be used to send the catalog."
    - Add new text indicating agreement to terms and conditions
    - Include a link to terms and conditions page
    - _Requirements: 7.2, 7.3, 7.4_

- [ ] 8. Verify responsive behavior and cross-browser compatibility
  - Test all changes on desktop, tablet, and mobile viewports
  - Verify functionality in Chrome, Firefox, and Safari
  - Check scrollbar interactions on touch devices
  - _Requirements: All_

- [ ] 9. Validate accessibility compliance
  - Verify logo alt text is present and descriptive
  - Test keyboard navigation for scrollbar and modal
  - Check color contrast ratios remain WCAG compliant
  - _Requirements: All_
