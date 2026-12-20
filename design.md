version: 4
project: 4
name: "Tamya Jones"
description: "A responsive NYC landmarks guide with six landmark pages, photo credits, visitor information, and a keyboard-accessible FAQ interaction."
tokensFile: "tokens.css"
colors:
  defaultText: "var(--primary-text)"
  defaultBackground: "var(--primary-background)"
  action: "var(--action)"
  hover: "var(--action-hover)"
  buttonText: "var(--button-text)"
  alternateText: "var(--alternate-text)"
  alternateBackground: "var(--alternate-background)"
  alternateAction: "var(--alternate-action)"
  alternateHover: "var(--alternate-action-hover)"
  alternateButtonText: "var(--alternate-button-text)"
typography:
  rootSizeSource: "html font-size in tokens.css"
  bodyFamily: "var(--base-family)"
  headingFamily: "var(--headings-family)"
  bodySize: "var(--text-size-md)"
  smallSize: "var(--text-size-sm)"
  bodyLineHeight: "var(--line-height-base)"
  headingLineHeight: "var(--line-height-headings)"
textScale:
  xs: "var(--text-size-xs)"
  sm: "var(--text-size-sm)"
  md: "var(--text-size-md)"
  lg: "var(--text-size-lg)"
  xl: "var(--text-size-xl)"
  2xl: "var(--text-size-2xl)"
  3xl: "var(--text-size-3xl)"
headingSizes:
  h1: "var(--text-size-3xl)"
  h2: "var(--text-size-2xl)"
  h3: "var(--text-size-xl)"
  h4: "var(--text-size-lg)"
  h5: "var(--text-size-md)"
  h6: "var(--text-size-sm)"
spacing:
  base: "var(--space-unit)"
  space-1: "var(--space-1)"
  space-2: "var(--space-2)"
  space-3: "var(--space-3)"
  space-4: "var(--space-4)"
  space-6: "var(--space-6)"
  space-8: "var(--space-8)"
  space-12: "var(--space-12)"
  space-16: "var(--space-16)"
  space-24: "var(--space-24)"
  space-32: "var(--space-32)"
layout:
  pageWidth: "var(--page-width)"
  gridGap: "var(--grid-gap)"
  sectionSpacing: "var(--section-spacing)"
  contentPadding: "var(--content-padding)"
---

# NYC Landmarks — Project 4 Design System

## Overview

This project is a responsive guide to six NYC landmarks: the Statue of Liberty, Empire State Building, Staten Island Ferry, Wonder Wheel, Yankee Stadium, and Roosevelt Island Tramway. The home page introduces the tour, includes a video, highlights one landmark, and links to the six detail pages. Each detail page includes an introduction, image and photo credit, information about the landmark, directions, visitor links, and previous/next navigation.

The site uses the existing navy, green, cream, and pale-blue palette. Montserrat is used for headings and Open Sans for body text. The same token file is linked before the main stylesheet on every page so the design stays consistent.

## Colors

Use `var(--primary-text)` on `var(--primary-background)` for the main page. The alternate pale-blue areas use `var(--alternate-text)` and `var(--alternate-background)`. Links use the green action colors in the main theme and the blue action colors in alternate areas. Keep links underlined and provide a visible focus style.

Check text, links, buttons, and hover states for WCAG contrast. Do not assume a color combination passes without testing it with a contrast checker.

## Typography

Use `var(--base-family)` for paragraphs and `var(--headings-family)` for headings. The body uses `var(--text-size-md)`; smaller credits use `var(--text-size-sm)` or `var(--text-size-xs)`. Heading sizes follow the variables listed above. Keep headings in order and use one page-level h1 on each page.

## Spacing and layout

Spacing uses the `--space-*` variables. The page width, grid gap, section spacing, and content padding use the layout variables in tokens.css. The landmark cards use CSS Grid, while the header navigation and previous/next links use Flexbox. Images stay within their containers and the detail layout changes to one column on smaller screens.

## Responsive behavior

The stylesheet includes breakpoints at 900px and 600px. At narrower widths, the header and navigation stack, the landmark details become a single column, and the home-page navigation becomes a two-column link grid. The landmark card grid adjusts to the available width. The home and detail pages use square image sources for smaller screens where provided.

## Interaction and accessibility

The home page includes a short FAQ using native HTML `details` and `summary` elements. Visitors can open and close each answer using a mouse, touch, or keyboard. This is separate from the main navigation, and the native elements provide built-in keyboard behavior. Focus styles are visible for links and the FAQ summary.

Images include descriptive alt text, photo credits link to their original sources, the video iframe has a title, and navigation landmarks have accessible labels. Continue checking all pages with keyboard navigation and at mobile and desktop widths.

## Files

- `index.html`: home page, video, featured landmark, FAQ, and six-card landmark grid.
- `landmark-liberty.html`, `landmark-empire.html`, `landmark-ferry.html`, `landmark-wonder.html`, `landmark-yankee.html`, and `landmark-tram.html`: individual landmark pages.
- `tokens.css`: shared CSS design tokens and base styles.
- `style.css`: site layout, responsive rules, and component styling.
- `site-map.md`: page hierarchy and navigation order.
- `Narrow.tokens.json` and `Wide.tokens.json`: token exports for the two responsive layouts.
- `project4-quick-check.md` and `project4-self-assessment.md`: review notes and remaining manual checks.

## Do and Don't

### Do
- Keep the shared palette and typography consistent across all pages.
- Use the existing CSS variables for spacing, colors, and type.
- Keep alt text meaningful and photo credits attached to their images.
- Test keyboard access, responsive layouts, and contrast.

### Don't
- Add unrelated pages or extra names to the project.
- Rely on color alone to communicate information.
- Mark a test as passed unless it has actually been completed.
- Add one-off styles when an existing token can be used.
