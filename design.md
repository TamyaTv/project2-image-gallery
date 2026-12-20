---
format: mmp240-design-system
version: 1
project: 4
name: NYC Landmarks Guide
settings:
  minWidth: '390'
  maxWidth: '1440'
  rootSize: '16'
  wideRootSize: '17'
  typeScale: '1.18'
  wideTypeScale: '1.2'
  bodyFont: Open Sans
  headingFont: Montserrat
  bodyWeight: '400'
  headingWeight: '700'
  lineHeight: '1.6'
  headingLineHeight: '1.15'
  h1: xxxl
  h2: xxl
  h3: xl
  h4: lg
  h5: md
  h6: sm
  space: '8'
  pageWidth: '1200'
  gridGap: '4'
  contentPadding: '3'
  wideContentPadding: '4'
  sectionSpacing: '8'
  wideSectionSpacing: '10'
  useShadow: false
  shadowPreset: custom
  shadowValue: none
  useBorder: true
  borderWidth: '1'
  borderStyle: solid
  useRadius: true
  radiusSmall: '4'
  radiusLarge: '10'
  iconLibrary: lucide
  role-primary-background: neutral-100
  role-primary-text: primary-700
  role-alternate-background: secondary-100
  role-alternate-text: greyscale-800
  role-action: action-500
  role-action-hover: action-700
  role-alternate-action: action-600
  role-alternate-action-hover: action-700
  role-focus-ring: brand-700
  role-button-background: action-500
  role-button-text: greyscale-100
  role-button-hover-background: action-700
  role-button-hover-text: greyscale-100
  role-nav-background: neutral-100
  role-nav-text: action-500
  role-nav-hover: action-700
  role-nav-current: neutral-700
  role-card-background: greyscale-100
  role-card-text: primary-700
  role-card-border: neutral-400
  role-icon-color: primary-700
seeds:
- name: primary
  value: '#182638'
- name: secondary
  value: '#EDF2F7'
- name: action
  value: '#465B3A'
- name: accent
  value: '#DCE5D5'
- name: neutral
  value: '#F7F5EF'
- name: brand
  value: '#182638'
shades:
- name: primary
  values:
  - step: 100
    value: '#D9E6F7'
  - step: 200
    value: '#B5C3D4'
  - step: 300
    value: '#92A0B3'
  - step: 400
    value: '#717F92'
  - step: 500
    value: '#516073'
  - step: 600
    value: '#344254'
  - step: 700
    value: '#182638'
  - step: 800
    value: '#101C2D'
  - step: 900
    value: '#081322'
- name: secondary
  values:
  - step: 100
    value: '#EDF2F7'
  - step: 200
    value: '#D4D9DE'
  - step: 300
    value: '#BCC0C5'
  - step: 400
    value: '#A4A8AD'
  - step: 500
    value: '#8D9195'
  - step: 600
    value: '#767A7E'
  - step: 700
    value: '#606468'
  - step: 800
    value: '#4B4F53'
  - step: 900
    value: '#373B3E'
- name: action
  values:
  - step: 100
    value: '#D9EBD0'
  - step: 200
    value: '#B2C5A8'
  - step: 300
    value: '#8CA082'
  - step: 400
    value: '#687D5D'
  - step: 500
    value: '#465B3A'
  - step: 600
    value: '#3D5232'
  - step: 700
    value: '#35482A'
  - step: 800
    value: '#2D3F22'
  - step: 900
    value: '#25361B'
- name: accent
  values:
  - step: 100
    value: '#EBF1E6'
  - step: 200
    value: '#DCE5D5'
  - step: 300
    value: '#C2CBBB'
  - step: 400
    value: '#A9B1A2'
  - step: 500
    value: '#90988A'
  - step: 600
    value: '#798073'
  - step: 700
    value: '#62695C'
  - step: 800
    value: '#4C5246'
  - step: 900
    value: '#373D32'
- name: neutral
  values:
  - step: 100
    value: '#F7F5EF'
  - step: 200
    value: '#DDDBD6'
  - step: 300
    value: '#C4C2BD'
  - step: 400
    value: '#ACAAA4'
  - step: 500
    value: '#94928D'
  - step: 600
    value: '#7D7B76'
  - step: 700
    value: '#666560'
  - step: 800
    value: '#504F4B'
  - step: 900
    value: '#3C3A36'
- name: brand
  values:
  - step: 100
    value: '#D9E6F7'
  - step: 200
    value: '#B5C3D4'
  - step: 300
    value: '#92A0B3'
  - step: 400
    value: '#717F92'
  - step: 500
    value: '#516073'
  - step: 600
    value: '#344254'
  - step: 700
    value: '#182638'
  - step: 800
    value: '#101C2D'
  - step: 900
    value: '#081322'
additional_colors: []
---
# Design system

Prepared by: Tamya Jones

## Overview

NYC Landmarks Guide is a simple local guide to places around New York City. The site builds on the NYC Landmarks Guide from the previous project. I want visitors to be able to look through the places, recognize them from the photos, and find the page they are interested in without having to figure out a complicated layout.

## Colors

I kept the dark blue, soft off-white, light blue-gray, and muted green colors from the existing NYC Landmarks Guide. They already work with the landmark photos and give the pages a clean look without making the colors compete with the pictures. The green is used for links and buttons, while the light backgrounds keep the text and images easy to see.

Use the default page colors for most of the site. Use the alternate background for sections that need to feel separate, such as extra information or a supporting section. Keep text dark and links underlined so they are easy to notice. The white card background gives each landmark image and its information a clear space.

## Typography

Open Sans is used for regular text because it is easy to read for descriptions and other information. Montserrat is used for headings and the site title so the page titles stand out from the body text. The heading sizes follow the same order on each page, with one main h1 and smaller headings underneath it.

The text size grows slightly from narrow screens to wide screens. Body copy should stay comfortable to read, and small text should only be used for captions or photo credits. Avoid using too many different font sizes on the same page.

## Layout

The layout should stay simple and image-focused. On wide screens, the homepage can show landmark cards in multiple columns, with enough room between them. On narrow screens, the cards should stack so the photos and titles are still easy to see. The main content should stay centered and stop growing at the maximum site width.

Use the same spacing values across pages. Keep the space around headings, photos, and sections consistent instead of adding different spacing to every page. The page should not feel crowded on a phone, but the wide layout should still use the available space.

## Responsive layout

The navigation can wrap when there is not enough room, but it should remain easy to use. Landmark cards should move from a multi-column grid to a single column on narrow screens. Images should resize with their containers and keep their important subject visible. Each page should use the same header, navigation, and footer so visitors do not have to relearn the layout.

## Elevation and Depth

I am keeping shadows off so the site does not look too heavy. A thin border helps separate cards from the page background, and the small corner radius keeps the cards from looking too sharp without making them overly rounded. Use the same border and radius on repeated cards and buttons.

## Interaction, components and icons

The navigation, buttons, and cards should look consistent across the site. Links stay underlined, change color on hover, and show a visible focus outline when someone uses a keyboard. Buttons use the green action color with white text. Cards use a white background, a thin border, and a small amount of spacing around the content.

Use icons only when they help explain an action or a type of information. They should not replace labels or make the page harder to understand. Lucide is the selected icon library, but the site does not need icons everywhere.

## Component notes

Use cards for the landmark previews on the homepage and for related places when it makes sense. Each card should have a photo, a clear place name, and a short description or link to the full page. Keep the image treatment consistent across cards. Navigation should include the main site pages and remain usable at both screen sizes.

## Icon usage

Lucide icons can be used for small supporting actions such as an arrow beside a “Read more” link or a map-related label. Keep icons decorative when the nearby text already explains the action. Do not use an icon by itself when a text label is needed.