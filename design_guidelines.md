# ACID ERP Design Guidelines

## Design Approach
**System-Based Approach**: Following Material Design principles with custom manufacturing-focused adaptations. The design prioritizes information density and workflow efficiency while maintaining modern aesthetics.

## Design Tokens

### Typography
- **Primary Font**: Inter or Roboto (sans-serif)
- **Hierarchy**: 
  - H1: 2xl font-bold (Module titles)
  - H2: xl font-semibold (Section headers)
  - Body: base font-normal (Content)
  - Small: sm font-medium (Labels, metadata)

### Color Palette
- **Background**: #F8F9FA (Light neutral)
- **Navbar**: #2D2D2D (Dark charcoal)
- **Status Colors**:
  - Complete/Success: #4CAF50 (Green)
  - In-Process/Info: #2196F3 (Blue)
  - Urgent/Error: #F44336 (Red)
  - New/Warning: #FFC107 (Amber)
- **Text**: #2D2D2D on light, #FFFFFF on dark
- **Borders**: #E0E0E0 (Subtle dividers)

### Spacing System
**Tailwind Units**: Use 2, 4, 6, 8, 12, 16 for consistent rhythm
- Card padding: p-6
- Section gaps: gap-6
- Container margins: mx-4, my-8
- Component spacing: space-y-4

## Layout Structure

### Navigation Bar
- **Position**: Sticky top with dark theme (#2D2D2D)
- **Height**: h-16
- **Components**: Logo + Module links (Reporting, Finance, Production, Quality Control, Accounting) + User profile
- **Icons**: Use Heroicons for consistency
- **Responsive**: Full menu on desktop, hamburger on mobile

### Dashboard Grid
- **Container**: max-w-7xl mx-auto
- **Layout**: Single column stack with section cards
- **Sections Order**: Task Overview → Alerts & Events → User Tips & News

### Task Overview Section
- **Layout**: Horizontal scrollable container (overflow-x-auto)
- **Cards**: Modular cards with rounded-lg, shadow-md
- **Card Content**: Title, description, status badge, action button
- **Scroll Behavior**: Smooth snap-scroll on mobile

### Alerts & Events Section
- **Layout**: Grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- **Categories**: API Confirmations, Finish Material, Housekeeping, Production
- **Expandable**: Collapsible sections with chevron icons
- **Alert Items**: Compact list with timestamp and severity indicator

### User Tips & News Panel
- **Layout**: Single column card
- **Style**: Minimalistic with subtle borders
- **Content**: Expandable items with "Read more" links
- **Hierarchy**: Icon + headline + brief description

## Component Library

### Atoms
- **Button**: Rounded-md with hover:opacity-90 transition, px-4 py-2
- **Badge**: Inline-flex rounded-full px-3 py-1 text-sm with status colors
- **Icon**: w-5 h-5 from Heroicons, consistent stroke width

### Molecules
- **Card**: bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition
- **StatusTag**: Badge + icon combination showing workflow state
- **TaskItem**: Title + metadata + badge + action area

### Organisms
- **TaskCard**: Complete task representation with all metadata
- **AlertCard**: Categorized alert with collapsible details
- **ModuleNav**: Full navigation with dropdown menus

## Responsive Breakpoints
- **Mobile**: Base styles, single column
- **Tablet**: md: (768px) - 2 columns where applicable
- **Desktop**: lg: (1024px) - Full 3-column grid

## Interactive States
- **Hover**: Shadow elevation (shadow-md → shadow-lg), opacity-90 for buttons
- **Active**: Scale-95 transform, darker color variant
- **Focus**: ring-2 ring-blue-500 for accessibility

## Accessibility
- **Contrast**: Maintain WCAG AA (4.5:1 for text)
- **ARIA**: Labels on all interactive elements
- **Keyboard**: Full navigation support with visible focus states
- **Screen Readers**: Semantic HTML with descriptive labels

## Images
No hero images required. This is a functional ERP dashboard prioritizing information density over visual marketing elements.