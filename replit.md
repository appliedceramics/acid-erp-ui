# Applied Ceramics ACID ERP Dashboard

## Project Overview

Modern, responsive ERP dashboard redesign for Applied Ceramics Inc., a manufacturing company specializing in ceramics, quartz, silicon, sapphire, and semiconductor components. The system features employee task management, alerts, scheduling capabilities, and quick access shortcuts.

## Architecture

The project follows strict **Atomic Design** methodology:

- **Design Tokens** → **Atoms** → **Molecules** → **Organisms** → **Pages**

### Technology Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: React Query (TanStack Query)
- **Routing**: Wouter
- **Backend**: Express.js
- **Storage**: In-memory storage (MemStorage)

## Component Architecture

### Design Tokens (`client/src/index.css`)
- Material Design-inspired color palette with manufacturing-specific status colors
- Typography: Inter font family
- Spacing system: Consistent spacing scale
- Dark mode support with CSS custom properties

### Atoms
- **StatusBadge**: Color-coded status indicators (new, in-process, complete)
- **ThemeToggle**: Light/dark mode switcher

### Molecules
- **TaskCard**: Individual task display with status, dates, and actions
- **AlertItem**: Alert notification component
- **NewsItem**: News/tips display component
- **PhotoEditor**: Advanced avatar photo editor with zoom, rotate, move, and circular crop

### Organisms
- **Navbar**: Redesigned lighter header with:
  - Company logo (ACI)
  - Search menu dropdown
  - Company directory button
  - Help Desk contact button
  - Change system date button
  - Back to Dashboard button
  - Theme toggle
  - Responsive mobile menu
  
- **QuickActions**: Search bar with quick action buttons (New Task, New Order, Schedule)
- **QuickStats**: Real-time metrics dashboard (In Progress, Completed, Pending, Total Orders)
- **Shortcuts**: Manageable quick links/favorites system
- **TaskOverview**: Collapsible task grid with filters and settings
- **AlertsGrid**: Collapsible alert categories (Quality Reports, E-Travelers, Travelers, etc.)
- **NewsList**: Collapsible user tips and updates

### Pages
- **Dashboard**: Main dashboard combining all organisms

## Key Features

### 1. Collapsible Sections
All main sections (Tasks, Alerts, News) are collapsible with chevron indicators for better information management.

### 2. Manageable Shortcuts/Favorites
Users can add/remove quick link shortcuts to frequently used features.

### 3. Responsive Design
- Mobile-first approach
- No horizontal scrolling
- Responsive grid layouts (1-4 columns based on screen size)
- Compact, information-dense design

### 4. Dark Mode
Full light/dark theme support with WCAG AA accessibility compliance.

### 5. Header Features
- Search menu functionality
- Company directory access
- Help Desk contact
- Dashboard navigation
- System date management

## Design Guidelines

See `design_guidelines.md` for comprehensive design system documentation including:
- Color palette and usage
- Typography scale
- Component patterns
- Spacing and layout rules

## File Structure

```
client/src/
├── components/
│   ├── atoms/
│   │   ├── StatusBadge.tsx
│   │   └── ThemeToggle.tsx
│   ├── molecules/
│   │   ├── TaskCard.tsx
│   │   ├── AlertItem.tsx
│   │   ├── NewsItem.tsx
│   │   └── PhotoEditor.tsx
│   ├── organisms/
│   │   ├── Navbar.tsx
│   │   ├── QuickActions.tsx
│   │   ├── QuickStats.tsx
│   │   ├── Shortcuts.tsx
│   │   ├── TaskOverview.tsx
│   │   ├── AlertsGrid.tsx
│   │   ├── NewsList.tsx
│   │   └── ProfileEditor.tsx
│   └── examples/
│       ├── QuickStats.tsx
│       ├── QuickActions.tsx
│       └── Shortcuts.tsx
├── pages/
│   └── Dashboard.tsx
├── index.css (Design Tokens)
└── App.tsx

shared/
└── schema.ts (Data models)

server/
├── index.ts
├── routes.ts
└── storage.ts
```

## Recent Changes (November 14, 2025)

### Navigation Menu Implementation

1. **Completed Reporting Navigation Menu** (Nov 13-14):
   - General (Delivery Logs, Receiving Logs)
   - Sales (7 nested submenus)
   - Purchasing (Receipts, Open Orders)
   - Accounting:
     - Accounts Payables (Status Reports, Aged Payables with 4-level nesting)
     - Accounts Receivables (Invoice Reports, Cash Receipts, Open Receivables Aging, A/R Journal)
     - **General Ledger** (14 items including Trial Balance, Income Statement, Balance Sheet, Cash Flow)
   - Production (11 performance and traveler reports)

2. **Completed Business Navigation Menu** (Nov 14):
   - **Catalogs** (comprehensive):
     - Direct items: Customers, Inventory Items, Incomplete Items, Tools Inventory, Assemblies & Kits
     - Part Reservation (Reserve New P/N, Reserved Parts)
     - Inventory Adjustments (Receipt, Issue, Cost, Physical, Inc. Inv.)
     - Reserved Items, Property Items, Account Numbers, Vendors
     - KPD (Groups, Codes)
     - Remote Server: ACID-US 4.0 (Copy Customer, Copy Item, Submit Electronic Order)
   - **Human Resources (HR)**: Employees
   - **Sales** (full workflow):
     - New Order Allocation, Part Lookup, Customer RFQ's, Customers Drawings
     - Quotations (Enter, Create from TXT, List)
     - Enter Sales Order (SO, Return)
     - Change/Void Sales Orders (List, By SO)
     - Enter Shipments (List, By SO)
     - Samples (Order Form, Waiting Zone)
     - Electronic Orders (Create EO, EO List, eZone)
     - IN/OU Replenish Orders
   - **Purchasing**:
     - Enter Purchase Order (PO, Return)
     - Change/Void Purchase Orders
     - Receiving
   - **PISAK**: Tenant Manager, Floors Manager, Spaces Manager

3. **Completed Quality Control Navigation Menu** (Nov 14):
   - IPI Tracker
   - **Samples** (nested): Samples Waiting Zone, Active Log
   - IDR/EDR
   - Repair On The Fly
   - **IDR Reporting** (nested): View All IDRs, IDR Discrepancy per Group
   - **EDR Reporting** (nested): View All EDRs, EDR Discrepancy per Group
   - Minor Log
   - **Action Forms** (nested): Action Forms List, Action Forms Log, Scan Action Form
   - **General Action Requests** (nested): Create General Action Request, General Action Requests, Scan General Action Request
   - IDR Travelers Report
   - First Articles

### Dashboard Features (Nov 13-14)

4. **Eliminated horizontal scrolling** - Tasks now display in responsive grid
5. **Added collapsible functionality** to all main sections (Tasks, Alerts, News)
6. **Created Shortcuts/Favorites** component for quick access management
7. **Redesigned Navbar** with:
   - Lighter background (uses card background)
   - **Icon-only Dashboard button** with tooltip showing "Dashboard" on hover (Nov 14)
   - **Icon-only Resources button** (Layers icon) with tooltip showing "Resources" on hover (Nov 14)
   - **Icon-only Help Desk button** (OngoingIT logo) with tooltip showing "Help Desk" on hover (Nov 14)
   - Company logo as simple image (logo dropdown removed Nov 14)
   - Search menu with dropdown
   - Company directory, Change Date buttons
   - Responsive mobile menu
   
8. **Premium Feature Button Styling** (Nov 14):
   - Created `.btn-feature` utility class for distinctive premium controls
   - Applied to Resources, Dashboard, and Help Desk buttons for visual prominence
   - **Design System Refinement** (grayscale gradient):
     - Background: Grayscale gradient (light: 88%→96%, dark: 20%→28%)
     - Glass border: Semi-transparent border with dual-layer inset glow
     - Glow effect: Base 8px spread, intensifies to 16px on hover, 20px on focus
     - Micro-interactions: Smooth 200ms transitions, subtle lift (-1px) on hover
     - **Icon colorization**: SVG icons and images grayscale at rest, colorize to primary blue on hover, info teal on active
   - **Image Support**: Extended CSS to handle both SVG icons and bitmap images with consistent grayscale-to-color transitions
   - **Dark Mode Adaptation**: Proper contrast with darker gradients and adjusted glow effects
   - **Accessibility**: Full aria-label support, keyboard navigation, proper focus states, tooltips
   - **Design Tokens**: Dedicated CSS variables for surface gradient, border, glow, and icon colors
   
9. **Help Desk Dual Access** (Nov 14):
   - Added Help Desk to Resources → Utilities dropdown menu (first item)
   - Maintained icon-only Help Desk button in main navbar
   - **UX Strategy**: Dual access provides quick icon access for power users + discoverable dropdown entry for onboarding
   - **Logical Grouping**: Help Desk with Bookmarks and Passwords in Utilities maps to "self-service support tools"
   - **Visual Consistency**: Both locations use OngoingIT logo with grayscale-to-color transition
   - **Dark Mode Fix**: Implemented lighter background chip (36-42% lightness) with disabled Radix overlay for logo visibility
   
10. **System Date Dual Access** (Nov 14):
   - Converted navbar System Date button to icon-only with btn-feature styling
   - Added System Date to Resources → Utilities dropdown menu (second item, after Help Desk)
   - **Calendar Date Picker** (Nov 15):
     - Opens calendar dialog when System Date button clicked (inactive state)
     - User selects date → Confirm activates System Date (button turns red)
     - Clicking active (red) button deactivates and **resets to today's date**
   - **Reset-to-Today Behavior**: Deactivating System Date always returns to current real date
   - **Dialog Accessibility**: Esc key and outside click dismiss calendar without activating
   - **Toggle Functionality**: Button turns red (destructive variant) when active, returns to btn-feature styling when inactive
   - **Dynamic Tooltip**: "Change System Date - Currently Set as: MM-DD-YYYY" format using Intl.DateTimeFormat
   - **State Synchronization**: Navbar and dropdown menu item share toggle state via useState hook
   - **Visual Indicators**: 
     - Calendar icon only (Settings badge removed Nov 15)
     - Dropdown shows "Active" text indicator when toggled on
     - Full aria-label and aria-pressed accessibility support
   - **UX Pattern**: Follows same dual-access pattern as Help Desk for consistency
   
11. **Advanced Avatar Photo Editor** (Nov 15):
   - Created `PhotoEditor` molecule component with professional editing capabilities
   - **Features**:
     - **Zoom**: Slider control (50-200%) with +/- buttons, real-time preview
     - **Rotate**: Slider control (0-359°) with +/- buttons (15° increments), real-time rotation
     - **Move/Position**: Drag image within frame to reposition crop area
     - **Circular Crop**: Visual overlay shows final avatar crop area
       - Dark semi-transparent mask outside circle (60% opacity)
       - White dashed circle border for clarity
     - **Tab Interface**: Switch between Zoom and Rotate modes
   - **UX Flow**:
     1. Click "Change Photo" in profile editor
     2. Select photo from file picker
     3. PhotoEditor dialog opens with selected image
     4. User adjusts zoom, rotation, and position
     5. Save applies circular crop and updates profile preview
   - **Technical Implementation**:
     - Canvas-based circular crop rendering
     - Mouse drag handlers for repositioning
     - Transform CSS for smooth zoom/rotate animations
     - Data URL export for edited photo
   - **Accessibility**: Full keyboard navigation, ARIA labels, tooltips on all controls
   - Reference design from Microsoft-style avatar editor
   
12. **Tightened layout** - Reduced spacing for more information-dense design
13. **Added Quick Stats** panel showing real-time metrics
14. **Enhanced QuickActions** bar with search and action buttons
15. **Refined color palette**:
   - Primary blue darkened to L=36% (light) / L=40% (dark) for better contrast
   - Info color changed to distinct teal/cyan (hue 196) to differentiate from primary blue
   - 19 lightness units separation between primary and info for clear visual distinction

## Development Notes

### Storage
- Currently using in-memory storage (MemStorage)
- All CRUD operations go through storage interface in `server/storage.ts`
- Schema defined in `shared/schema.ts` using Drizzle ORM

### Styling Conventions
- Follow Atomic Design structure strictly
- Use existing shadcn components
- Material Design-inspired color system
- Maintain WCAG AA contrast ratios
- Test IDs on all interactive elements

### State Management
- Use React Query for server state
- Local state with useState for UI interactions
- Collapsible states managed in respective organisms

## Assets

- Company logo (ACI): `attached_assets/ACI_LOGO-400-png_1763027135425.png`
- Help Desk/AdminZone logo (OngoingIT): `attached_assets/OngoingIT_logo-2-rgb IT ONLY_1763049689844.png`
- Gepard Thin Client logo: `attached_assets/gepard-192_1763050673725.png`

## Testing

All interactive elements include `data-testid` attributes following the pattern:
- Interactive: `{action}-{target}` (e.g., `button-submit`, `input-search`)
- Display: `{type}-{content}` (e.g., `text-username`, `card-task-${id}`)

## Future Enhancements

- Connect to real backend API
- Implement authentication
- Add data persistence with database
- Expand filtering and search capabilities
- Add more dashboard widgets
- Implement real-time notifications
