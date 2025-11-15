# Applied Ceramics ACID ERP Dashboard

Modern, responsive ERP dashboard UI for Applied Ceramics Inc. Built with React, TypeScript, Tailwind CSS, and shadcn/ui components following strict Atomic Design architecture.

## Features

- 🎨 **Modern UI/UX** - Clean, professional interface with Material Design-inspired components
- 🌓 **Dark Mode** - Full light/dark theme support
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🔍 **Advanced Navigation** - Comprehensive menu system for Reporting, Business, Quality Control
- 📊 **Quick Stats Dashboard** - Real-time metrics and KPIs
- ✅ **Task Management** - Employee task tracking with status badges
- 🔔 **Alert System** - Quality reports, travelers, and notifications
- 👤 **User Profile** - Advanced avatar editor with zoom, rotate, and crop
- 🌍 **Multi-language Support** - Language selector with flag icons
- 📅 **System Date Override** - Testing and development date control
- ⚡ **Premium UI Components** - Icon-only buttons with grayscale gradient styling

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Radix UI** - Accessible component primitives
- **TanStack Query (React Query)** - Data fetching and state management
- **Wouter** - Lightweight routing
- **Framer Motion** - Animations

### Backend (Current - for reference)
- **Express.js** - Web server
- **In-memory storage** - Temporary data layer (to be replaced with PHP/MySQL)

## Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd <project-directory>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration (optional for standalone frontend):

```env
# Session secret (if using Express backend)
SESSION_SECRET=your-secret-key-here

# Database (if using PostgreSQL)
DATABASE_URL=postgresql://user:password@host:port/database

# API Base URL (for PHP backend integration)
VITE_API_BASE_URL=http://localhost:8000/api
```

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Integration with PHP/MySQL Backend

This React frontend is designed to integrate with your existing PHP/MySQL ERP system.

### Integration Steps

1. **Configure API Base URL**
   
   Set the PHP backend URL in your `.env` file:
   ```env
   VITE_API_BASE_URL=https://your-php-backend.com/api
   ```

2. **Update Query Client**
   
   The React Query client in `client/src/lib/queryClient.ts` automatically uses the base URL for all API requests.

3. **API Requirements**
   
   Your PHP backend should provide REST endpoints for:
   - Authentication (`/api/auth/login`, `/api/auth/logout`)
   - Tasks (`/api/tasks`)
   - Orders (`/api/orders`)
   - Alerts (`/api/alerts`)
   - User profile (`/api/user/profile`)
   - Stats/metrics (`/api/stats`)

4. **CORS Configuration**
   
   Enable CORS in your PHP backend:
   ```php
   header("Access-Control-Allow-Origin: https://your-frontend-url.com");
   header("Access-Control-Allow-Credentials: true");
   header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
   header("Access-Control-Allow-Headers: Content-Type, Authorization");
   ```

5. **Session/Authentication**
   
   The frontend expects session cookies or JWT tokens for authentication.

## Project Structure

```
├── client/src/
│   ├── components/
│   │   ├── atoms/          # Basic UI elements (StatusBadge, ThemeToggle)
│   │   ├── molecules/      # Simple components (TaskCard, AlertItem, PhotoEditor)
│   │   ├── organisms/      # Complex components (Navbar, QuickStats, TaskOverview)
│   │   └── ui/             # shadcn/ui components
│   ├── pages/              # Route pages (Dashboard, Reporting, Business, etc.)
│   ├── lib/                # Utilities and configuration
│   ├── index.css           # Design tokens and global styles
│   └── App.tsx             # Main application component
├── server/                 # Express backend (optional/reference)
├── shared/                 # Shared types and schemas
└── attached_assets/        # Images and static assets
```

## Design System

See `design_guidelines.md` for comprehensive information about:
- Color palette and theming
- Typography system
- Component patterns
- Spacing and layout rules
- Dark mode implementation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run db:push` - Push database schema changes (if using PostgreSQL)

## Key Components

### Navbar
- Company logo and branding
- Search functionality
- Navigation menus (Reporting, Business, Quality Control)
- User profile with avatar editor
- Language selector
- System date override
- Help Desk access
- Theme toggle

### Dashboard
- Quick Stats (metrics and KPIs)
- Quick Actions (search, new task, new order)
- Shortcuts/Favorites management
- Task Overview with filters
- Alerts Grid (Quality Reports, Travelers, etc.)
- News/Tips feed

### Profile Editor
- User information management
- Advanced avatar photo editor
  - Zoom control (50-200%)
  - Rotation control (0-359°)
  - Drag to reposition
  - Circular crop preview
  - Real-time preview

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Contributing

This is a proprietary ERP system for Applied Ceramics Inc.

## License

Proprietary - All Rights Reserved

## Support

For issues or questions, contact the development team or Help Desk.

---

**Applied Ceramics Inc. - Modern ERP Dashboard**
