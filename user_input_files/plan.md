# Architectural Plan for Single-Page Landing Page

## Overview
Transform the existing multi-page site into a single-page landing page by consolidating content from `index.html`, `about.html`, and `contact.html` into a unified `index.html`. The page will feature three main sections: Hero/Profile, About, and Contact, with a top navigation bar enabling smooth scrolling between sections. Maintain existing styling from `styles.css` and integrate `script.js` and `formvalidation.js`.

## Proposed HTML Structure
The new `index.html` will have the following structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Elizabeth Akinsiku - Profile</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <nav class="navbar">
    <a href="#hero">Home</a>
    <a href="#about">About Me</a>
    <a href="#contact">Contact Us</a>
  </nav>

  <section id="hero">
    <!-- Hero/Profile content from original index.html -->
    <article class="profile-card" data-testid="test-profile-card">
      <!-- Full profile-card content -->
    </article>
  </section>

  <section id="about">
    <!-- About content from original about.html -->
    <main class="aboutme" data-testid="test-about-page">
      <!-- All about sections -->
    </main>
  </section>

  <section id="contact">
    <!-- Contact content from original contact.html -->
    <main id="contactform">
      <!-- Contact form and content -->
    </main>
  </section>

  <script src="script.js"></script>
  <script src="formvalidation.js"></script>
</body>
</html>
```

## CSS Modifications
To support the single-page layout, the following changes to `styles.css` are proposed:

1. **Global Styles:**
   - Add `html { scroll-behavior: smooth; }` for smooth scrolling navigation.

2. **Body Layout:**
   - Change `body` from centered flex layout to full-page layout:
     ```css
     body {
       margin: 0;
       font-family: "Poppins", sans-serif;
       background: var(--bg);
       color: var(--text);
       min-height: 100vh;
       padding: 0;
       display: block; /* Remove flex centering */
     }
     ```

3. **Navigation:**
   - Make navbar sticky or fixed at top:
     ```css
     .navbar {
       position: sticky;
       top: 0;
       z-index: 100;
       /* Existing styles */
     }
     ```
   - Update links to use anchor links with smooth scroll.

4. **Sections:**
   - Add base styles for sections:
     ```css
     section {
       min-height: 100vh;
       padding: 2rem;
       display: flex;
       justify-content: center;
       align-items: flex-start;
     }
     #hero {
       background: var(--bg); /* Maintain hero background */
     }
     #about, #contact {
       background: var(--bg);
       color: #ffffff; /* White text for about/contact */
     }
     ```

5. **Profile Card in Hero:**
   - Adjust `.profile-card` to fit within section, possibly remove max-width constraints or adjust for full-width.

6. **About Section:**
   - Ensure `.aboutme` styles work within section, adjust margins/padding.

7. **Contact Section:**
   - Ensure form styles work, adjust for section layout.

8. **Responsiveness:**
   - Update media queries to handle section-based layout instead of centered card.
   - Ensure sections stack vertically on mobile, with appropriate padding.

## Script Integration Strategy
- **script.js:** Targets `[data-testid="test-user-time"]` in the hero section. No changes needed as the element remains in the same location.
- **formvalidation.js:** Targets `#contactForm` in the contact section. No changes needed as the form ID remains the same.
- Both scripts are included at the bottom of the body, ensuring DOM elements are loaded before execution.
- No conflicts expected since selectors are unique.

## Implementation Considerations
- **Content Migration:** Copy content from `about.html` and `contact.html` into respective sections, removing redundant `<html>`, `<head>`, and `<body>` tags.
- **Navigation Active State:** Update navbar to highlight active section on scroll (may require additional JavaScript if desired).
- **Accessibility:** Ensure anchor links have proper focus states and ARIA labels.
- **Testing:** After implementation, test responsiveness across devices, form validation, and time update functionality.

## Mermaid Diagram for Page Structure
```mermaid
graph TD
    A[Navbar] --> B[Hero Section]
    A --> C[About Section]
    A --> D[Contact Section]
    B --> E[Profile Card]
    C --> F[Bio, Goals, etc.]
    D --> G[Contact Form]
```

This plan maintains the existing design aesthetics while creating a cohesive single-page experience.