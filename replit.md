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
│   │   └── NewsItem.tsx
│   ├── organisms/
│   │   ├── Navbar.tsx
│   │   ├── QuickActions.tsx
│   │   ├── QuickStats.tsx
│   │   ├── Shortcuts.tsx
│   │   ├── TaskOverview.tsx
│   │   ├── AlertsGrid.tsx
│   │   └── NewsList.tsx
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

## Recent Changes (November 13, 2025)

1. **Eliminated horizontal scrolling** - Tasks now display in responsive grid
2. **Added collapsible functionality** to all main sections (Tasks, Alerts, News)
3. **Created Shortcuts/Favorites** component for quick access management
4. **Redesigned Navbar** with:
   - Lighter background (uses card background)
   - **Premium ACID Logo Dropdown Menu** featuring:
     - Wider layout (w-72) with gradient background and primary border accent
     - Three organized sections: Servers, Applications, Utilities
     - Server items with flag badges (USA, Croatia) in circular overlays
     - Colored icons: Info (servers), Orange (GASTRO), Success (Bookmarks), Warning (Passwords)
     - Logo items (Gepard, AdminZone) with grayscale-to-color transitions
     - Enhanced hover states with elevation effects
   - **Enhanced Help Desk button** with OngoingIT logo featuring:
     - Grayscale filter by default
     - Smooth color transition on hover/focus/press (200ms ease-out)
     - Subtle scale animation (105%) on interaction
     - Responsive sizing: 20x20px desktop, 18x18px mobile
   - Search menu with dropdown
   - Company directory, Help Desk, Change Date buttons
   - Responsive mobile menu
5. **Tightened layout** - Reduced spacing for more information-dense design
6. **Added Quick Stats** panel showing real-time metrics
7. **Enhanced QuickActions** bar with search and action buttons
8. **Refined color palette**:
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
