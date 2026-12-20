---
title: Emerald @ Delta Dental
pubDate: 2021-07-01 00:00
tags:
  - project
  - accessibility
  - design-systems
  - ux-design
imgUrl: '../../assets/project-emerald.png'
description: I supported the Design team to build a collection of adaptive and accessible UI components to allow designers and developers to deliver a great user experience, keeping consistency across applications. It included establishing design guidelines, patterns, best practices and launching a component library. 
---

# Emerald @ Delta Dental

I was the UX Lead at Emerald, the Delta Dental design system. During my time there, I supported the launch of the Delta Dental design system, created and documented 24+ components and guidelines, while coaching other designers on design best practices and scaling the library to be adopted at an enterprise level. 

I also organized and spoke in a few workshops and events, educating the Product, Design, and Engineering communities on adopting accessibility as an essential part of the design process.

Besides being a designer lead, I also acted as the site Lead at DLANTE, Delta Dental's ERG for Latinx & Hispanic employees, I was member of the accessibility committee, and co-founder and author at [UXBridge](https://medium.com/ux-bridge), a Medium blog to share design learnings and experiences.

**My team**

   - Design System Manager
   - UX Lead: 1 (me) 
   - Product Designer: 1 
   - Visual Designer: 1
   - Engineers: 2
   - QA: 1 
   - Product Manager: 1
   - Dedicated UX Researcher: 1 

## Emerald components and documentation  

Below is the list regarding the documentation and components I created at Emerald.
At Delta Dental we used Sketch and Storybook for documentation. The components were built using React. 

**Design guidelines**
   - Color palette
   - Form patterns
   - Grids
   - Typography 
   - File hygiene 

**Communication components**
   - Accordions
   - Alerts
   - Badge
   - Data table
   - Help link
   - Icons
   - Info badge
   - Modals
   - Mini-tip
   - Pagination 
   - Status

**Collecting information**
   - Dropdowns
   - Checkbox
   - Radio-buttons
   - Text fields

**Action**
   - Autosuggest
   - Breadcrumbs
   - Buttons
   - IconButton
   - Links
   - Pagination
   - Search input
   - Simple menu
   - Toggle switch

<br/>

![Two Delta Dental member account pages. The first has one circular loader in the center for the whole page. The second has a progress bar loader in each of two sections of the page.](../../assets/project-emerald-loader.png)

<small>Loader example</small>

<br/>

![Provider Search results page, loaded and loading. While loading, gray skeleton shapes replace the list of dentists and the map.](../../assets/project-emerald-skeleton.png)

<small>Skeleton example</small>

<br/>

You can find the documentation and context regarding the images above by checking the following links: 
  - <a href="../../project-emerald-loader.pdf" target="_blank" rel="noopener" >Loader (PDF)</a>
  - <a href="../../project-emerald-skeleton.pdf" target="_blank" rel="noopener" >Skeleton (PDF)</a>

The same content is also available as text:

<details>
<summary>Text version of the Loader PDF</summary>

Loaders are animated progress indicators to inform users of the status of ongoing progress, recommended to use if the page takes up to 3000ms to load the content.

The loader component appears in a centered position when a web page or its content takes too long to load. Loaders sit on top of a white overlay. The overlay covers the loading content area and fades out when the page is 100% loaded, revealing the content.

Emerald has two design variations for loaders: the progress bar loader and the orbit loader. The designer will recommend the variation.

**Page-level loader**

Use a page-level loader when loading the full content of the page at once. The example shows the Benefits overview page of a member account, with an orbit loader in the center and the message "Please wait while we set things up to you!"

**Loader in sections of the page**

Breaking the load in sections makes the waiting time more pleasant, because the user can see what is being loaded. For consistency, use the same variation when more than 2 sections are loading on the page. Use it:

- If the page has multiple data sources to load (APIs or third party sources), such as a dashboard page.
- When the page doesn't have a repeated block or pattern layout. For repeated layouts, use a skeleton instead.

The example shows the Plan ahead for a visit page, with progress bar loaders in two sections and the messages "Loading the image" and "Processing your network information".

**Determinate loader**

It displays how long an operation will take. Use it when the APIs or third parties can display a granular progress of the loading activity. Example: inside a section of the page while processing payment, when the API can return the wait time.

**Indeterminate loader**

It doesn't display how long an operation will take. Use it when the progress has an unspecified wait time. Example: page-level content that can't give a time estimate.

**Usage guidelines for loaders**

- Only use a loader when it is necessary. If the page takes less than 3 seconds to load, showing a loading animation isn't relevant.
- Center-align it inside a parent container, on desktop and mobile.
- The loader icon will have the attribute aria-label, and it can have aria-live when the content is loaded (for voice accessibility tools).
- Colors used in all loaders: neutral-3 (BFBFBF) and green-2 (40A828).
- A customized message is required, 20px below the loader and centered, to minimize the frustration of waiting. The designer will provide the text. It should not exceed one line, in 16px Gotham-Book (400).
- If the designer doesn't provide a custom text, the standard text will be "Please wait while we set things up to you!"

**Progress bar loader**

Emerald uses the linear progress bar based on Material UI (MUI). Only the visual style changes to match Delta Dental standards and branding. It accepts a value in the range 0-100, which helps screen readers. The animation is linear, from left to right. Check MUI for code implementation, size, animation and responsive behavior.

- **Determinate:** It fills from 0 to 100%, with a percentage indicator 8px to the right of the bar. The bar is 448px wide and the percentage type is 20px.
- **Indeterminate:** The green indicator is 112px wide, 25% of the fixed 448px track, and the bar is 16px high. It doesn't show a percentage.

**Orbit loader**

The orbit loader is the Emerald replacement for the traditional spinner. It accepts a value in the range 0-100, which helps screen readers. The standard loader is 88px wide and the percentage type is 24px. Resizing is not recommended, but possible if needed to fit the design, following a 4px grid and with a percentage no smaller than 20px.

- **Determinate:** The large gray circle is static. A 24px dot moves clockwise along it, followed by a green line that shows the percentage loaded, and stops at the top when the content loads. The percentage is centered inside the circle. The stroke is 4px.
- **Indeterminate:** The large gray circle is static. The dot moves clockwise in a loop until the page loads. The stroke is 4px. It doesn't show a green path or a percentage.

**Displaying a check mark**

A variation of the determinate orbit loader replaces the percentage with a check mark when the content is loaded. Use it for a section of the page where the user needs a confirmation status, such as payment progress or a new account submission.

</details>

<details>
<summary>Text version of the Skeleton PDF</summary>

A skeleton is a version of the page with placeholders for the content you will see. Elements are progressively revealed until the page is fully loaded.

Skeleton screens significantly improve UX by mitigating the frustration of entirely blank screens and giving users an idea of what content will look like before it loads. They're easy to build because they don't require any details about actual content data and only mimic the UI. Skeletons are also referred to as content placeholders, content loaders, and ghost elements.

**Shapes**

- Thin bars represent textual elements.
- Rectangles and squares represent tiles.
- Circles represent avatars, icons and logos.

Two page composition examples, for desktop and mobile, combine them: a circle next to two bars at the top, a large rectangle, and several thin bars below it. Developers refer to this documentation to apply the shapes.

**When to use a skeleton**

Only use skeleton states on container-based components like tiles and structured lists, or data-based components like data tables and cards. In most cases, action components (buttons, input fields, checkboxes, toggles) do not need one. Never represent toast notifications, overflow menus, dropdown items, modals, and loaders with skeleton states. Elements inside a modal may have a skeleton state, but the modal itself should not.

- When the layout has repeated blocks or patterns.
- To give the user an intuition of what is going to be displayed on the page or section.
- When the design doesn't change its specs after the content loads.
- When more than 3 elements are loading at the same time.
- In high-traffic pages, such as the member online account, Provider Search catalog and Shop Experience.
- When pages or sections are gradually populated with content as it becomes available.

**Design specs**

- The skeleton is just a representation of the page using basic shapes. The simplest is better: a light visual design avoids cognitive load.
- Shapes are displayed in grayscale and never use color.
- Background: a 90 degree linear gradient from neutral-4 (#DFDFDF) at 0% to neutral-5 (#F2F2F2) at 100%. Border radius: 4px.
- The shapes have a pulsing wave effect to indicate they are loading. The color moves from left to right, from neutral-4 to neutral-5. The Emerald skeleton is based on MUI; refer to MUI for the animation.

**Usage guidelines for skeletons**

- The portion of the screen that displays the skeleton is the portion the user can see without scrolling. If the user scrolls and there is still content being loaded, a skeleton will be displayed.
- The skeleton loads data values and content, not containers.
- It should always represent the page or section in a recognizable way.
- Skeletons are responsive and adapt to the screen size.
- Not all components need to be replaced. Content that loads instantly, static elements and action-based components won't require it.
- Each loading step adds details to the page until no skeleton shapes are present.
- Content should replace skeleton shapes immediately when the data is available.
- Emerald uses a 4px baseline and layout grid to create a scale that provides flexibility.

**Don't**

- Don't combine the shapes, for example adding a circle to a rectangle or subtracting it. The shapes should be a single layer over only the content to be loaded.
- Don't over-detail the page. The skeleton only gives an idea of what is coming, not a mirror of the design with all its details and nuances.

**Shape dimensions**

Placeholders sit in the same position as on the live screen, following a 4px grid. Textual elements follow the height of the type they replace: the bar is tallest for h1 and gets smaller for h2, h3, h4, h5, body and note text.

**Examples of usage**

- An ID card in the enrollee portal. The skeleton keeps the Delta Dental logo and replaces the name, plan and numbers with gray bars.
- Provider Search results. The skeleton keeps the header and search fields, and replaces the list of dentists with gray bars and the map with a large gray rectangle. It covers only the part of the screen visible without scrolling.

**Wireframe example**

Skeleton shapes can also be used as placeholders for low-fidelity wireframes, which helps the designer when building primary layouts and concepts. The example shows the member account ID card page next to a gray wireframe of it. This is not a skeleton loader.

</details>

**Disclaimer:** The Emerald design system was an internal resource and private to Delta Dental designers and engineers. Unfortunately I can't share much of it here. Feel free to reach out if you want to learn more about my work on Emerald.

## Emerald component process 

### The approach 

**Design**
1. Compare 
1. Concept
   - Design concepts
   - Write design documentation
   - Define behaviors
1. Evaluate
   - Delta Dental standards
   - Accessibility 
   - Usability
   - Reusability 
1. Review and select 
   - Component bash
   - Engineering evaluation
   - Critique
   - Review request

**Engineer**
1. Investigate
   - Open source component
   - Implementation accessibility 
1. Build 
   - Open source code
   - Fix accessibility issues (if applicable)
   - Adjust semantic tokens 
   - Write developer documentation
1. Test 
   - Run unit tests
   - Define test cases
   - Specifications
   - Accessibility test
   - Pull request 

<br/>

![Component creation process diagram, with the design and engineering steps listed above. After investigating, engineers may find that a design revision is necessary, which goes back to the concept step.](../../assets/project-emerald-component-process.png)

<br/>

### Component lifecycle

1. Component created
1. Adoption
   - Accessibility issue
   - Usability challenge
   - New scenario (when applicable)
   - Implementation issue
   - Branding update
1. Fix
   - or deprecate when applicable
1. Rollout 

<br/>

![UI component lifecycle diagram, with the steps listed above, from component created to rollout.](../../assets/project-emerald-component-lifecycle.png)

<br/>

### Ensuring accessibility 

One of the core values of Emerald was accessibility. We believed it was everyone’s job in the team, no matter their role. We worked closely with product managers, designers, engineers, accessibility specialists, QAs and a third party auditing agency to bring awareness, education and remediation regarding accessibility.

<br/>

![Diagram of the key roles in ensuring accessibility: product management, designer, engineer, accessibility lead, QA and auditing agency. How they connect is described below the image.](../../assets/project-emerald-accessibility.png)

<details>
<summary>Text version of the key roles diagram</summary>

- Product management receives compliance input from QA and the auditing agency, policy definitions from the accessibility lead, and bug reports from QA.
- Designers give specifications to engineers.
- Engineers tell designers what is viable.
- The accessibility lead trains designers, engineers and QA.

</details>

<br/>

### Component definition of done  
For all components, we needed to ensure:

   - Well structured design file 
   - Usage guidelines were defined
   - Behaviors were documented 
   - Have no significant evidence of usability issues
   - Not redundant
   - Not application-specific 
   - Accessible 
   - Have passed linting
   - Have completed unit tests written and passed
   - Include all functionality as documented 
   - Design and documentation reviewed and approved by at least 2 designers 
   - Buildable with low effort 
   - React component reviewed by a designer and at least 2 developers
   - Responsive (mobile-friendly) 
   - Conformant with Brand guidelines 

<br/>

![A piece of paper showing a checklist for a component definition of done used during a design system workshop.](../../assets/project-emerald-ds-checklist.jpg)

<small>Design system workshop around “definition of done”</small>

<br/>

## Learnings 

Working at Delta Dental was an incredible experience for me! I had an incredible group of teammates and learned a lot, particularly about accessibility. I was able to work with a diverse team, and grow as a lead by launching the design system from scratch and mentoring many designers. 

If I could go back and change anything, I would enhance the documentation process, making it easier for designers to update content. It would save us time and make the work more efficient. 

<br/>

💙 <ins>Kudos from my manager:</ins>

> "Cintia, I’m sure you already know, but you’ve had an incredible impact on the team, culture and work. Emerald absolutely wouldn't be what it is without your leadership, constant focus on quality, accessibility, and active support for so many people on the team. Your help in advocating for a more inclusive product and workspace inspire me and have helped us make Emerald into a place that can drive those changes."

<br/>