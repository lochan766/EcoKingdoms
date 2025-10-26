# Design Guidelines: NH Wallpaper & Home Decor

## Design Approach

**Primary Reference:** Luxury home brands (Restoration Hardware, West Elm) combined with high-end service portfolio aesthetics. The design emphasizes craftsmanship, attention to detail, and aspirational living through sophisticated visual presentation.

**Core Principles:**
- Premium aesthetic through generous whitespace and refined typography
- Trust-building through professional imagery and clear service communication
- Gallery-focused presentation showcasing transformation results
- Approachable sophistication - elegant but not intimidating

## Typography

**Font Families:**
- Headings: "Playfair Display" or "Cormorant Garamond" (serif, elegant)
- Body/UI: "Inter" or "Manrope" (sans-serif, clean readability)
- Accents: "Montserrat" (uppercase, light weight for labels)

**Type Scale:**
- Hero Headlines: text-5xl to text-7xl, font-serif
- Page Titles: text-4xl to text-5xl, font-serif, font-semibold
- Section Headers: text-3xl to text-4xl, font-serif
- Card Titles: text-xl to text-2xl, font-medium
- Body Text: text-base to text-lg, leading-relaxed
- Small Labels: text-xs to text-sm, uppercase, tracking-wider

## Layout System

**Spacing Units:** Tailwind primitives: 4, 6, 8, 12, 16, 20, 24, 32
- Component padding: 6, 8, 12
- Section vertical spacing: 16, 20, 24, 32
- Container gaps: 8, 12, 16

**Grid Structure:**
- Desktop containers: max-w-7xl with px-8
- Portfolio galleries: 3-column masonry (lg:grid-cols-3 md:grid-cols-2)
- Service cards: 3-column grid
- Two-column layouts: 60/40 split for text/image pairings

## Component Library

### Navigation

**Header:** Fixed top navigation (h-20) with transparent-to-solid on scroll
- Logo left (h-10 to h-12)
- Center: Primary nav links (Home, Services, Portfolio, About, Contact)
- Right: Phone number with icon, "Get Quote" CTA button
- Mobile: Hamburger menu with full-screen overlay

**Footer:** Rich multi-column layout
- Column 1: Logo, tagline, social icons
- Column 2: Quick links (Services, Portfolio, FAQs)
- Column 3: Contact info (address, phone, email, hours)
- Column 4: Newsletter signup with input field
- Bottom bar: Copyright, privacy policy, certifications/affiliations

### Homepage Components

**Hero Section:** Full-width (h-screen) with large background image
- Overlay gradient (bottom to transparent)
- Centered content: Headline + subheadline + dual CTAs
- CTAs: Primary "Request Consultation" + Secondary "View Portfolio"
- Scroll indicator at bottom
- Blurred background on CTA buttons for readability

**Services Overview:** 3-column grid
- Icon or small image top (h-16 w-16 rounded)
- Service name heading
- Brief description (2-3 lines)
- "Learn More" link with arrow
- Hover: subtle lift effect
- Padding: p-8, gap-6

**Portfolio Preview:** Masonry grid showing 6 featured projects
- Overlay on hover reveals project name and category
- "View Full Portfolio" CTA centered below grid
- Each image card: aspect-ratio-square to aspect-ratio-4/3

**Trust Indicators Section:** 4-column stat display
- Large number (text-5xl, font-bold)
- Label beneath (years experience, projects completed, satisfied clients, certifications)
- Light background differentiation

**Testimonials Carousel:** 2-column layout showing 2 testimonials
- Quote text (text-lg, italic)
- Client name, location, and photo (circular, w-16 h-16)
- Star rating display
- Navigation dots below
- Padding: p-12, max-w-6xl

**CTA Banner:** Full-width section with background image overlay
- Centered headline: "Transform Your Space Today"
- Supporting text and phone number prominently displayed
- Single primary CTA button with blurred background
- Padding: py-32

### Services Page Components

**Service Detail Cards:** Expanded cards per service type
- Large representative image (h-64 to h-80)
- Service title and comprehensive description
- Bulleted features/benefits list
- Process timeline visualization (4-5 steps with icons)
- Pricing starting information
- "Schedule Consultation" CTA
- Layout: alternating left/right image-text splits

**Process Section:** Horizontal timeline
- 5-6 numbered steps with icons
- Brief description under each
- Connecting line between steps
- Mobile: vertical stack

### Portfolio Page Components

**Gallery Grid:** Filterable masonry layout
- Filter tabs: All, Residential, Commercial, Wallpaper, Paint, Decor
- Mix of portrait/landscape images (natural aspect ratios)
- Hover: zoom-in effect with overlay showing project details
- Click: opens full-screen modal with project details

**Project Detail Modal:**
- Large hero image with thumbnail carousel below
- Project title, location, completion date
- Challenge/solution narrative
- Materials used list
- Client testimonial if available
- Close button top-right

### About Page Components

**Story Section:** Two-column split
- Left: Large founder/team photo (h-96)
- Right: Company history, mission statement (max-w-prose)
- Heritage timeline showing key milestones

**Team Grid:** 3-4 column layout
- Professional headshots (aspect-square, rounded-lg)
- Name, title, brief bio
- Years of experience badge

**Certifications Display:** Logo grid showing partnerships and certifications
- Grayscale with color on hover
- 4-6 logos per row

### Contact Page Components

**Split Layout:** 50/50 desktop, stacked mobile
- Left: Contact form
  - Fields: Name, Email, Phone, Service Interest (dropdown), Message (textarea)
  - Clear labels above inputs
  - Large submit button
  - Form validation indicators
  - Padding: p-12
- Right: Contact information card + embedded map
  - Business hours prominently displayed
  - Multiple contact methods (phone, email, address)
  - Social media links
  - Map iframe or placeholder (h-64)

**FAQ Accordion:** Below contact form
- Common questions about services, pricing, timeline
- Expandable sections with smooth animation

## Images

**Homepage Hero:** Professional installation shot showing craftsman applying premium wallpaper in an elegant room. Full-screen (h-screen), subtle overlay gradient for text readability. Position: Top of homepage.

**Service Page Images:** High-quality before/after transformations, detail shots of wallpaper patterns and textures, team members working on installations. Each service section uses h-64 to h-80 imagery.

**Portfolio Gallery:** 20-30 finished project photos showcasing variety of styles, rooms, and applications. Mix of wide shots and detail close-ups. Natural aspect ratios in masonry grid.

**About Page:** Team photo (group or individuals), workspace/showroom image, historical photos if applicable. Professional headshots for team members (square format).

**Trust-Building:** Client home transformations, material samples, certification badges, brand partner logos.

All images should convey quality, professionalism, and aspirational living. Use authentic project photos rather than stock imagery when possible.

## Responsive Behavior

**Desktop (lg):** 
- Multi-column grids (3-4 columns)
- Side-by-side image/text layouts
- Expanded navigation
- Larger imagery

**Tablet (md):**
- 2-column grids
- Stacked image/text sections
- Touch-optimized button sizes (min h-12)

**Mobile (base):**
- Single column throughout
- Full-width cards
- Hamburger navigation
- Stacked contact form
- Priority content ordering
- Larger tap targets (min h-14)

## Interactions

**Minimal Animation Philosophy:**
- Smooth scroll behavior
- Fade-in on scroll for sections (duration-300)
- Gallery image zoom on hover
- Button hover: subtle shadow increase
- NO decorative animations
- NO parallax effects

**Button States:**
- Primary: Solid with backdrop-blur when on images
- Hover: Gentle shadow growth
- Focus: Visible outline for accessibility

**Accessibility:**
- WCAG AA contrast ratios minimum
- Alt text for all images
- Keyboard navigation support
- Form field labels and error states
- Skip navigation link