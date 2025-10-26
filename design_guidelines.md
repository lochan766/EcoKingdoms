# Design Guidelines: Fantasy Resource Management & Community Builder

## Design Approach

**Primary Reference:** Hybrid approach combining fantasy strategy games (Civilization, Banished, Frostpunk) with eco-simulation aesthetics (Eco, Cities: Skylines). The design balances immersive fantasy theming with clear data visualization for resource management.

**Core Principles:**
- Immersive fantasy world-building through visual hierarchy
- Information clarity for complex resource systems
- Approachable sustainability messaging without preaching
- Touch-friendly interfaces for cross-device play

## Typography

**Font Families:**
- Primary Headings: "Cinzel" or "Philosopher" (medieval fantasy feel)
- UI Labels & Body: "Inter" or "Rubik" (clean, modern readability)
- Numbers/Stats: "JetBrains Mono" (monospaced for data alignment)

**Type Scale:**
- Hero/Page Titles: text-5xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold  
- Card Titles: text-xl to text-2xl, font-medium
- Body/UI Text: text-base to text-lg
- Small Labels: text-sm, uppercase tracking-wide
- Data/Numbers: text-lg to text-2xl, font-mono

## Layout System

**Spacing Units:** Consistent use of Tailwind spacing: 2, 4, 6, 8, 12, 16, 20, 24 units
- Micro spacing (icons, inline elements): 2, 4
- Component padding: 6, 8
- Section spacing: 12, 16, 20
- Major separations: 24

**Grid Structure:**
- Dashboard: 12-column grid with 2-3 column sidebars for persistent info
- Resource cards: 3-4 column grid (lg:grid-cols-4 md:grid-cols-2)
- Mobile: Single column stack with priority-based ordering

## Component Library

### Navigation
**Primary Game HUD:** Fixed top bar (h-16) containing:
- Kingdom/settlement name with level badge
- Resource counters (wood, stone, food, gold) with icons
- Season/time indicator with animated icon
- Settings/profile button group

**Side Panel:** Left sidebar (w-64 to w-80) with:
- Building menu with categorized icons
- Community roster with avatars
- Quick actions panel
- Collapsible on mobile (hamburger menu)

### Core Game Components

**Resource Cards:**
- Elevated cards with subtle borders (border-2)
- Icon + resource name header
- Large number display (text-4xl, font-mono)
- Trend indicator (arrow + percentage change)
- Quick action button at bottom
- Spacing: p-6, gap-4

**Building Tiles:**
- Square or landscape ratio cards
- Illustration/icon placeholder at top (h-32 to h-40)
- Building name and level
- Resource costs displayed as inline badges
- Construction progress bar if applicable
- Hover state: slight elevation increase

**Community Member Cards:**
- Avatar circle (w-12 h-12 to w-16 h-16)
- Name and role labels
- Skill indicators as horizontal bars
- Status badges (working, resting, learning)
- Click to expand for detailed view
- Grid layout: 2-3 columns on desktop

**Sustainability Tracker:**
- Circular progress indicator for overall eco-score
- Category breakdown (energy, waste, biodiversity) as smaller rings or bars
- Achievement badges for milestones
- Tips panel with actionable suggestions
- Located in dedicated dashboard section or modal

**Crafting/Production Interface:**
- Recipe card layout showing inputs → outputs
- Ingredient slots with quantity selectors
- Animated arrow or process visualization
- Time estimate and sustainability impact score
- Batch production slider
- "Craft" button with resource availability check

**Modal Dialogs:**
- Centered overlay with backdrop blur
- Max width: max-w-2xl to max-w-4xl
- Padding: p-8 to p-12
- Clear header with close button (top-right)
- Content area with scrollable overflow
- Action buttons footer with primary/secondary hierarchy

### Data Visualization

**Resource Flow Charts:**
- Production and consumption trends over time
- Line graphs with filled areas
- Interactive tooltips on hover
- Time range selector (24h, 7d, 30d)

**Stats Dashboard:**
- 2x2 or 3x3 grid of metric cards
- Each shows: icon, label, large number, change indicator
- Compact spacing (p-4) for density

### Forms & Input

**Build/Action Forms:**
- Clear labels with helper text
- Numeric steppers for quantities
- Checkbox/toggle for options
- Visual preview of outcomes
- Cost summary before confirmation
- Submit button shows resource availability state

**Sliders:**
- Resource allocation controls
- Population assignment
- Production priorities
- Clear min/max labels, current value displayed

## Imagery

### Hero Section (Landing/Tutorial)
**Large Hero Image:** Full-width fantasy landscape showing a thriving village with sustainable elements (windmills, gardens, green roofs). Position: Top of landing page, h-96 to h-screen with vertical centering of overlaid content.

**In-Game Imagery:**
- Building illustrations for each structure type
- Resource icons (hand-drawn fantasy style)
- Character portraits for community members
- Environment backgrounds showing seasonal changes
- Achievement badges with nature motifs

**Placement Strategy:**
- Main game view: Illustrated map/settlement view as background
- Building menu: Icon thumbnails for each structure
- Tutorial screens: Illustrated examples
- Achievement unlocks: Celebratory imagery in modals

## Interactions & States

**Button States:**
- Default: Solid with subtle shadow
- Hover: Slight scale (scale-105) and shadow increase
- Disabled: Reduced opacity with "insufficient resources" tooltip
- Loading: Spinner icon with text change

**Card Interactions:**
- Hover: Gentle lift (shadow-lg)
- Selected/Active: Border highlight with glow effect
- Clickable areas clearly indicated with cursor-pointer

**Animations:** Minimal and purposeful
- Resource counter updates: Brief highlight pulse
- Construction progress: Smooth bar fill
- New achievements: Confetti or sparkle effect
- Page transitions: Subtle fade (duration-200)
- NO continuous background animations
- NO distracting particle effects

## Responsive Behavior

**Desktop (lg):** 
- Multi-panel layout with persistent sidebars
- 3-4 column grids for cards
- Expanded data visualizations

**Tablet (md):**
- 2-column grids
- Collapsible side panels with toggle
- Touch-optimized button sizes (min h-12)

**Mobile (base):**
- Single column stack
- Bottom navigation for primary actions
- Swipeable cards for browsing
- Larger tap targets (min h-14)
- Priority-based content ordering

## Special Considerations

**Cross-Device Sync Indicator:**
- Subtle cloud icon showing sync status
- Toast notification on successful sync
- Warning state if offline

**Accessibility:**
- Icon buttons include aria-labels
- Resource counts announced for screen readers
- Keyboard navigation for all interactions
- Sufficient color contrast (WCAG AA minimum)
- Focus indicators clearly visible

**Progressive Disclosure:**
- Tutorial overlays for new players (dimmed background, spotlighted element)
- Advanced features unlock with progression
- Tooltips for all game mechanics
- Help icon in HUD for contextual assistance