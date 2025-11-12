# Requirements Document

## Introduction

This specification defines the UI/UX improvements for the Humanlly website home page. The improvements focus on enhancing visual hierarchy, improving user experience through better scrolling interactions, optimizing spacing, adding proper image links, updating branding elements, and refining form interactions. These changes aim to create a more polished and professional user experience while maintaining the existing design system.

## Glossary

- **Hero Section**: The full-screen landing section at the top of the home page featuring the main headline and call-to-action
- **What We Do Section**: The horizontal scrollable card section showcasing the company's four main service offerings
- **India's Most Trusted Section**: The About section featuring the company description and process image
- **Healthcare Card**: One of the four service cards in the What We Do section, specifically the fourth card about Healthcare & Hospitality services
- **Footer**: The bottom section of the page containing company information, navigation links, and contact details
- **Catalog Download Modal**: The popup dialog that appears when users click the floating download button
- **View All Button**: The button component used throughout the site for navigation to collection pages
- **System**: The Humanlly website frontend application

## Requirements

### Requirement 1: Hero Section Background Opacity

**User Story:** As a website visitor, I want the hero section background image to be less prominent, so that the text content is more readable and the focus is on the messaging.

#### Acceptance Criteria

1. WHEN THE System renders the Hero Section, THE System SHALL reduce the opacity of the background image overlay to create better text contrast
2. THE System SHALL maintain the existing dark overlay structure while adjusting opacity values
3. THE System SHALL ensure the hero text remains clearly readable against the adjusted background

### Requirement 2: What We Do Section Scrollbar Enhancement

**User Story:** As a website visitor, I want a more accessible horizontal scrollbar in the What We Do section, so that I can easily navigate through the service cards without confusion.

#### Acceptance Criteria

1. THE System SHALL reduce the width of the horizontal scrollbar in the What We Do Section to a more subtle size
2. THE System SHALL increase the height of the horizontal scrollbar to improve user accessibility and ease of interaction
3. THE System SHALL remove the text "← Scroll to see more →" from below the What We Do Section cards
4. THE System SHALL maintain the custom scrollbar styling defined in the design system

### Requirement 3: India's Most Trusted Section Spacing

**User Story:** As a website visitor, I want consistent spacing between sections, so that the page layout appears balanced and professional.

#### Acceptance Criteria

1. THE System SHALL remove excessive bottom padding or margin from the India's Most Trusted Section
2. THE System SHALL ensure consistent vertical spacing between the India's Most Trusted Section and the subsequent section
3. THE System SHALL maintain the existing internal spacing within the India's Most Trusted Section

### Requirement 4: Healthcare Card Image Link

**User Story:** As a website visitor, I want the Healthcare card to display the correct healthcare-themed image, so that the visual representation matches the service description.

#### Acceptance Criteria

1. THE System SHALL link the healthcare.jpg image file to the Healthcare & Hospitality service card in the What We Do Section
2. THE System SHALL ensure the image displays correctly with the existing card styling and hover effects
3. THE System SHALL maintain the image aspect ratio and cover behavior consistent with other service cards

### Requirement 5: Footer Logo Integration

**User Story:** As a website visitor, I want to see the company logo in the footer, so that the branding is consistent throughout the page.

#### Acceptance Criteria

1. THE System SHALL replace the text "Humanlly" in the footer with the Humally logo image
2. THE System SHALL use the "Humally logo-blue-yellow.png" file from the assets directory
3. THE System SHALL size the logo appropriately to fit within the footer layout without disrupting other elements
4. THE System SHALL maintain the existing footer structure and spacing

### Requirement 6: View All Button Hover State

**User Story:** As a website visitor, I want clear visual feedback when hovering over View All buttons, so that I understand the button is interactive.

#### Acceptance Criteria

1. WHEN a user hovers over a View All Button, THE System SHALL change only the border color to match the footer primary color
2. THE System SHALL maintain the existing button background and text colors during hover
3. THE System SHALL apply the hover effect consistently across all View All Button instances throughout the site

### Requirement 7: Catalog Download Modal Content Update

**User Story:** As a website visitor, I want clear information about terms and conditions when downloading the catalog, so that I understand what I'm agreeing to.

#### Acceptance Criteria

1. THE System SHALL center-align all content within the Catalog Download Modal
2. THE System SHALL remove the text "Your email will only be used to send the catalog." from the modal footer
3. THE System SHALL add new text indicating that the user agrees to terms and conditions when submitting the form
4. THE System SHALL maintain the existing modal layout, form validation, and submission functionality
