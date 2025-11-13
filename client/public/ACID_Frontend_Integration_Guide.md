# ACID System - Frontend Integration Guide

**Document Version:** 1.0  
**Date:** November 2024  
**Purpose:** Guide for integrating the new React frontend with existing ACID backend

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Overview](#system-overview)
3. [Prerequisites](#prerequisites)
4. [Architecture Overview](#architecture-overview)
5. [Step-by-Step Integration](#step-by-step-integration)
6. [Configuration Guide](#configuration-guide)
7. [API Mapping Strategy](#api-mapping-strategy)
8. [Authentication Integration](#authentication-integration)
9. [Data Model Mapping](#data-model-mapping)
10. [Testing Checklist](#testing-checklist)
11. [Migration Timeline](#migration-timeline)
12. [Troubleshooting](#troubleshooting)
13. [Common Pitfalls](#common-pitfalls)

---

## Executive Summary

This document provides a complete guide for integrating the new modern React/TypeScript frontend with the existing ACID backend system. The integration strategy focuses on **minimal backend changes** by creating an adapter layer in the frontend that translates between the new UI and legacy API structure.

### Key Points:
- **No backend modifications required** - All integration work happens in the frontend
- **Gradual rollout recommended** - Run both frontends side-by-side during migration
- **Session preservation** - Maintain existing authentication system
- **Data mapping layer** - Transform legacy data formats to new UI expectations

---

## System Overview

### Current New Frontend Stack:
- **Framework:** React 18 with TypeScript
- **State Management:** TanStack Query (React Query) v5
- **Routing:** Wouter
- **UI Components:** Shadcn UI + Radix UI
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Backend (Temporary):** Express.js (will be replaced by ACID backend)

### Integration Goal:
Replace the temporary Express backend with the existing ACID backend while keeping the new React frontend unchanged.

---

## Prerequisites

Before starting integration, ensure you have:

- [ ] Access to ACID backend API documentation
- [ ] Understanding of ACID backend authentication mechanism (sessions/JWT)
- [ ] List of all API endpoints used by the new frontend
- [ ] ACID backend CORS configuration access
- [ ] Development, staging, and production environment URLs
- [ ] Test accounts for authentication testing

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    New React Frontend                        │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          TanStack Query Layer                        │   │
│  │  - Fetches data from API                            │   │
│  │  - Manages caching and state                        │   │
│  └───────────────────┬──────────────────────────────────┘   │
│                      │                                       │
│  ┌──────────────────▼──────────────────────────────────┐   │
│  │          API Adapter Layer (NEW)                    │   │
│  │  - Maps new frontend calls → legacy endpoints      │   │
│  │  - Transforms response data formats                │   │
│  │  - Handles authentication headers                  │   │
│  └───────────────────┬──────────────────────────────────┘   │
│                      │                                       │
└──────────────────────┼───────────────────────────────────────┘
                       │ HTTPS
                       │
┌──────────────────────▼───────────────────────────────────────┐
│              Existing ACID Backend                           │
│  - Legacy API endpoints                                      │
│  - Existing authentication system                            │
│  - Database and business logic (unchanged)                   │
└──────────────────────────────────────────────────────────────┘
```

---

## Step-by-Step Integration

### Phase 1: Environment Setup (Week 1)

#### 1.1 Create Environment Configuration Files

Create `.env.development` in the project root:

```bash
# Development Environment
VITE_ACID_API_URL=http://localhost:8080/api
VITE_ACID_AUTH_TYPE=session
VITE_ENVIRONMENT=development
```

Create `.env.staging`:

```bash
# Staging Environment
VITE_ACID_API_URL=https://staging-acid.appliedceramics.com/api
VITE_ACID_AUTH_TYPE=session
VITE_ENVIRONMENT=staging
```

Create `.env.production`:

```bash
# Production Environment
VITE_ACID_API_URL=https://acid.appliedceramics.com/api
VITE_ACID_AUTH_TYPE=session
VITE_ENVIRONMENT=production
```

**Important:** Add `.env.local` to `.gitignore` for local developer overrides.

#### 1.2 Update TypeScript Environment Variables

Create `client/src/env.d.ts`:

```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ACID_API_URL: string
  readonly VITE_ACID_AUTH_TYPE: 'session' | 'jwt'
  readonly VITE_ENVIRONMENT: 'development' | 'staging' | 'production'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

---

### Phase 2: API Client Configuration (Week 1-2)

#### 2.1 Create API Configuration Module

Create `client/src/config/api.config.ts`:

```typescript
// API Configuration
export const API_CONFIG = {
  // Base URL from environment variable
  baseUrl: import.meta.env.VITE_ACID_API_URL || 'http://localhost:8080/api',
  
  // Authentication configuration
  auth: {
    type: import.meta.env.VITE_ACID_AUTH_TYPE || 'session',
    loginEndpoint: '/auth/login',
    logoutEndpoint: '/auth/logout',
    profileEndpoint: '/auth/profile',
  },
  
  // Endpoint mapping: new frontend → legacy backend
  endpoints: {
    // User & Profile
    userProfile: '/user/profile',
    updateProfile: '/user/profile/update',
    uploadAvatar: '/user/avatar/upload',
    
    // Dashboard
    quickStats: '/dashboard/stats',
    quickLinks: '/dashboard/links',
    tasks: '/tasks/list',
    
    // Tasks Management
    updateTaskStatus: '/tasks/update-status',
    createTask: '/tasks/create',
    deleteTask: '/tasks/delete',
    
    // Quick Stats Management
    getQuickStats: '/dashboard/quick-stats',
    updateQuickStat: '/dashboard/quick-stats/update',
    deleteQuickStat: '/dashboard/quick-stats/delete',
    
    // Quick Links Management
    getQuickLinks: '/dashboard/quick-links',
    updateQuickLink: '/dashboard/quick-links/update',
    deleteQuickLink: '/dashboard/quick-links/delete',
  },
  
  // Request configuration
  timeout: 30000, // 30 seconds
  retryAttempts: 3,
  retryDelay: 1000, // 1 second
} as const;
```

#### 2.2 Update Query Client Configuration

Modify `client/src/lib/queryClient.ts`:

```typescript
import { QueryClient, QueryKey } from "@tanstack/react-query";
import { API_CONFIG } from "@/config/api.config";

// Custom fetch function with authentication
async function authenticatedFetch(url: string, options: RequestInit = {}) {
  const fullUrl = url.startsWith('http') ? url : `${API_CONFIG.baseUrl}${url}`;
  
  const response = await fetch(fullUrl, {
    ...options,
    credentials: 'include', // Important: sends cookies with requests
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  // Handle authentication errors
  if (response.status === 401) {
    // Session expired - redirect to login
    window.location.href = '/login';
    throw new Error('Authentication required');
  }

  // Handle server errors
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
  }

  return response;
}

// Default query function
async function defaultQueryFn({ queryKey }: { queryKey: QueryKey }) {
  const url = queryKey[0] as string;
  const response = await authenticatedFetch(url);
  return response.json();
}

// API request helper for mutations
export async function apiRequest(
  url: string,
  options: RequestInit = {}
) {
  const response = await authenticatedFetch(url, options);
  
  // Some endpoints might return no content
  if (response.status === 204) {
    return null;
  }
  
  return response.json();
}

// Create query client
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: defaultQueryFn,
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: API_CONFIG.retryAttempts,
      retryDelay: API_CONFIG.retryDelay,
    },
  },
});
```

---

### Phase 3: Data Model Mapping (Week 2)

#### 3.1 Create Data Transformation Utilities

Create `client/src/utils/dataMappers.ts`:

```typescript
// Example: Map legacy employee/user data to new format
export function mapLegacyUserProfile(legacyData: any) {
  return {
    id: legacyData.user_id || legacyData.id,
    name: legacyData.user_name || legacyData.name,
    email: legacyData.email_address || legacyData.email,
    phone: legacyData.phone_number || legacyData.phone,
    country: legacyData.country_code || legacyData.country || 'US',
    profileImage: legacyData.avatar_url || legacyData.profile_image || null,
  };
}

// Example: Map legacy task data to new format
export function mapLegacyTask(legacyData: any) {
  return {
    id: legacyData.task_id || legacyData.id,
    title: legacyData.task_title || legacyData.title,
    description: legacyData.task_description || legacyData.description,
    assignedTo: legacyData.assigned_employee_name || legacyData.assigned_to,
    status: mapTaskStatus(legacyData.task_status || legacyData.status),
    priority: legacyData.priority_level || legacyData.priority || 'medium',
    dueDate: legacyData.due_date || null,
  };
}

// Map legacy status codes to new frontend status values
function mapTaskStatus(legacyStatus: string): string {
  const statusMap: Record<string, string> = {
    'NEW': 'todo',
    'PENDING': 'todo',
    'IN_PROGRESS': 'in-progress',
    'ACTIVE': 'in-progress',
    'COMPLETED': 'completed',
    'DONE': 'completed',
    'CANCELLED': 'cancelled',
  };
  
  return statusMap[legacyStatus?.toUpperCase()] || 'todo';
}

// Reverse mapping: new format → legacy format for updates
export function mapTaskStatusToLegacy(newStatus: string): string {
  const reverseMap: Record<string, string> = {
    'todo': 'PENDING',
    'in-progress': 'IN_PROGRESS',
    'completed': 'COMPLETED',
    'cancelled': 'CANCELLED',
  };
  
  return reverseMap[newStatus] || 'PENDING';
}
```

#### 3.2 Update Component Data Fetching

Example: Update `client/src/pages/Dashboard.tsx` to use mapped data:

```typescript
import { mapLegacyTask, mapLegacyUserProfile } from '@/utils/dataMappers';

// In your component:
const { data: rawTasks } = useQuery({
  queryKey: [API_CONFIG.endpoints.tasks],
});

// Transform data before using
const tasks = rawTasks?.map(mapLegacyTask) || [];
```

---

### Phase 4: Authentication Integration (Week 2)

#### 4.1 Session-Based Authentication (Most Common)

If ACID backend uses session cookies:

```typescript
// Login handler example
async function handleLogin(username: string, password: string) {
  try {
    const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.auth.loginEndpoint}`, {
      method: 'POST',
      credentials: 'include', // Critical: allows cookie storage
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error('Login failed');
    }

    const data = await response.json();
    
    // Redirect to dashboard or home page
    window.location.href = '/';
    
    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

// Logout handler
async function handleLogout() {
  try {
    await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.auth.logoutEndpoint}`, {
      method: 'POST',
      credentials: 'include',
    });
    
    // Clear local state and redirect
    queryClient.clear();
    window.location.href = '/login';
  } catch (error) {
    console.error('Logout error:', error);
  }
}
```

#### 4.2 JWT-Based Authentication (Alternative)

If ACID backend uses JWT tokens:

```typescript
// Store token after login
async function handleLoginJWT(username: string, password: string) {
  const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.auth.loginEndpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();
  
  // Store token in localStorage
  localStorage.setItem('acid_token', data.token);
  
  window.location.href = '/';
}

// Update authenticatedFetch to include token
async function authenticatedFetch(url: string, options: RequestInit = {}) {
  const token = localStorage.getItem('acid_token');
  
  const response = await fetch(`${API_CONFIG.baseUrl}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
  });
  
  // Handle token expiration
  if (response.status === 401) {
    localStorage.removeItem('acid_token');
    window.location.href = '/login';
    throw new Error('Token expired');
  }
  
  return response;
}
```

---

### Phase 5: CORS Configuration (Week 2)

#### 5.1 Required ACID Backend CORS Headers

The ACID backend must be configured to allow requests from the new frontend domain:

```
# Required HTTP Response Headers from ACID Backend

Access-Control-Allow-Origin: https://new-acid-frontend.appliedceramics.com
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With
Access-Control-Allow-Credentials: true
Access-Control-Max-Age: 86400
```

**Important Notes:**
- Replace the origin URL with your actual frontend domain
- `Access-Control-Allow-Credentials: true` is required for session cookies
- For development, you may need to allow `http://localhost:5000`

#### 5.2 Multiple Environment CORS Configuration

Development backend should allow:
```
Access-Control-Allow-Origin: http://localhost:5000
```

Production backend should allow:
```
Access-Control-Allow-Origin: https://acid-frontend.appliedceramics.com
```

---

## Configuration Guide

### Build Configuration for Different Environments

#### Development Build
```bash
npm run dev
# Uses .env.development automatically
```

#### Staging Build
```bash
npm run build -- --mode staging
# Uses .env.staging
```

#### Production Build
```bash
npm run build
# Uses .env.production
```

### Deployment Checklist

- [ ] Environment variables configured on hosting platform
- [ ] ACID backend CORS headers properly set
- [ ] HTTPS enabled (required for secure cookies)
- [ ] Session cookie domain configured correctly
- [ ] API base URL points to correct backend environment

---

## API Mapping Strategy

### Mapping Pattern

For each feature in the new frontend, map to corresponding ACID backend endpoints:

| Frontend Feature | Frontend API Call | Legacy ACID Endpoint |
|-----------------|-------------------|---------------------|
| User Profile | GET `/api/user-profile` | GET `/user/profile` |
| Update Profile | PATCH `/api/user-profile` | POST `/user/profile/update` |
| Task List | GET `/api/tasks` | GET `/tasks/list` |
| Update Task Status | PATCH `/api/tasks/:id/status` | POST `/tasks/update-status` |
| Quick Stats | GET `/api/quick-stats` | GET `/dashboard/stats` |
| Dashboard Links | GET `/api/quick-links` | GET `/dashboard/links` |

### Implementation Example

```typescript
// Example: Fetching tasks with endpoint mapping
const { data: tasks } = useQuery({
  queryKey: [API_CONFIG.endpoints.tasks], // Maps to '/tasks/list'
  select: (data) => data.map(mapLegacyTask), // Transform data
});

// Example: Updating task status
const updateTaskMutation = useMutation({
  mutationFn: async ({ taskId, status }: { taskId: string; status: string }) => {
    return apiRequest(API_CONFIG.endpoints.updateTaskStatus, {
      method: 'POST',
      body: JSON.stringify({
        task_id: taskId,
        status: mapTaskStatusToLegacy(status),
      }),
    });
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: [API_CONFIG.endpoints.tasks] });
  },
});
```

---

## Data Model Mapping

### Common Data Transformations

#### 1. Date Formats
```typescript
// Legacy: "2024-11-13 14:30:00"
// New:     "2024-11-13T14:30:00Z"

function transformDate(legacyDate: string): string {
  return new Date(legacyDate).toISOString();
}
```

#### 2. Boolean Values
```typescript
// Legacy: 1/0 or "Y"/"N"
// New:     true/false

function transformBoolean(legacyValue: any): boolean {
  if (typeof legacyValue === 'number') return legacyValue === 1;
  if (typeof legacyValue === 'string') return legacyValue.toUpperCase() === 'Y';
  return Boolean(legacyValue);
}
```

#### 3. Enum Values
```typescript
// Legacy: "STAT_PENDING", "STAT_COMPLETE"
// New:     "pending", "completed"

const statusMap: Record<string, string> = {
  'STAT_PENDING': 'pending',
  'STAT_IN_PROGRESS': 'in-progress',
  'STAT_COMPLETE': 'completed',
};

function transformStatus(legacy: string): string {
  return statusMap[legacy] || 'pending';
}
```

---

## Testing Checklist

### Pre-Integration Testing

- [ ] Document all API endpoints used by new frontend
- [ ] Test ACID backend endpoints with Postman/Insomnia
- [ ] Verify authentication flow (login/logout)
- [ ] Confirm CORS headers are properly configured
- [ ] Test with actual data from ACID backend

### Integration Testing

#### User Authentication
- [ ] Login with valid credentials
- [ ] Login with invalid credentials (should show error)
- [ ] Session persistence across page refreshes
- [ ] Logout functionality
- [ ] Session timeout handling (401 responses)

#### Dashboard Features
- [ ] Quick Stats display correctly
- [ ] Quick Stats editing works
- [ ] Quick Stats icon/color selection
- [ ] Quick Links display correctly
- [ ] Quick Links editing and reordering
- [ ] Task list loads with correct data
- [ ] Task status updates work

#### User Profile
- [ ] Profile data displays correctly
- [ ] Profile photo upload works
- [ ] Profile information updates save correctly
- [ ] Country selector shows correct flag
- [ ] Validation errors display properly

#### Navigation
- [ ] All dropdown menus work
- [ ] ACID logo dropdown (USA, HR, Gastro servers)
- [ ] Department navigation menus
- [ ] Language selector displays (design only)
- [ ] Theme toggle works
- [ ] System Date toggle functions

#### Data Integrity
- [ ] No data loss during updates
- [ ] Concurrent user updates handled correctly
- [ ] Proper error messages displayed
- [ ] Loading states show during API calls

### Cross-Browser Testing

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Testing

- [ ] Initial page load < 3 seconds
- [ ] API response times acceptable
- [ ] No memory leaks during navigation
- [ ] Large lists paginate/virtualize properly

---

## Migration Timeline

### Recommended Phased Rollout (8 Weeks)

#### Week 1-2: Setup & Configuration
- Set up environment variables
- Configure API client
- Test authentication flow
- Set up CORS on backend

#### Week 3-4: Feature Integration
- Implement data mapping layer
- Test each feature individually
- Create integration tests
- Fix data transformation issues

#### Week 5: Internal Testing
- Deploy to staging environment
- Internal team testing (5-10 users)
- Collect feedback
- Fix bugs and issues

#### Week 6: Limited Rollout
- Deploy to production (parallel to old frontend)
- Enable for 10% of users
- Monitor error logs closely
- Gather user feedback

#### Week 7: Expanded Rollout
- Increase to 50% of users
- Continue monitoring
- Address any issues
- Prepare for full rollout

#### Week 8: Full Rollout
- Enable for 100% of users
- Keep old frontend accessible for 2 weeks as fallback
- Monitor performance and errors
- Plan decommissioning of old frontend

### Rollback Plan

If critical issues arise:

1. **Immediate:** Reduce user percentage back to previous level
2. **Short-term:** Route all users back to old frontend
3. **Investigation:** Analyze error logs and user reports
4. **Fix:** Implement fixes in staging environment
5. **Retry:** Restart rollout at lower percentage

---

## Troubleshooting

### Common Issues and Solutions

#### Issue: CORS Errors in Browser Console

**Error Message:**
```
Access to fetch at 'https://acid-backend.com/api/tasks' 
from origin 'https://new-frontend.com' has been blocked by CORS policy
```

**Solution:**
- Check ACID backend CORS headers are properly configured
- Verify `Access-Control-Allow-Credentials: true` is set
- Ensure frontend domain is whitelisted in backend CORS config

---

#### Issue: Authentication Not Working

**Symptoms:** User can't log in, or session doesn't persist

**Solutions:**

1. **For Session Cookies:**
   - Ensure `credentials: 'include'` in all fetch calls
   - Check that cookies are being sent (Browser DevTools → Network → Request Headers)
   - Verify cookie domain matches frontend domain
   - Ensure HTTPS in production (required for secure cookies)

2. **For JWT:**
   - Verify token is being stored in localStorage
   - Check Authorization header is included in requests
   - Confirm token hasn't expired

---

#### Issue: Data Not Displaying Correctly

**Symptoms:** Fields are empty or showing wrong data

**Solution:**
- Check data transformation functions (mapLegacy*)
- Compare legacy API response with expected format
- Add logging to mapper functions:
  ```typescript
  export function mapLegacyTask(legacyData: any) {
    console.log('Legacy task data:', legacyData);
    const mapped = {
      id: legacyData.task_id || legacyData.id,
      // ...
    };
    console.log('Mapped task data:', mapped);
    return mapped;
  }
  ```

---

#### Issue: 401 Unauthorized Errors

**Symptoms:** API calls return 401, user gets logged out

**Solutions:**
- Session expired → Check session timeout settings
- Missing credentials → Verify `credentials: 'include'`
- Wrong endpoint → Check API_CONFIG endpoint mapping
- Token expired (JWT) → Implement token refresh logic

---

#### Issue: API Calls Timing Out

**Symptoms:** Long waits, timeout errors

**Solutions:**
- Check network latency between frontend and backend
- Verify ACID backend is responding (test with Postman)
- Increase timeout in API_CONFIG
- Implement loading states in UI
- Consider pagination for large data sets

---

#### Issue: Mixed Content Errors

**Error Message:**
```
Mixed Content: The page at 'https://frontend.com' 
was loaded over HTTPS, but requested an insecure resource 
'http://backend.com/api'
```

**Solution:**
- Ensure ACID backend URL uses HTTPS in production
- Update `.env.production` to use `https://` URL
- Never mix HTTP and HTTPS in production

---

## Common Pitfalls

### 1. Forgetting Credentials in Fetch Calls

**Problem:** Session cookies not sent with requests

**Solution:** Always include `credentials: 'include'`:
```typescript
fetch(url, {
  credentials: 'include', // Don't forget this!
  // ...
});
```

---

### 2. Incorrect Environment Variables

**Problem:** Frontend pointing to wrong backend

**Symptoms:**
- 404 errors in production
- Works locally but not in staging/production

**Solution:**
- Verify `.env.*` files have correct URLs
- Check hosting platform environment variables
- Test each environment separately

---

### 3. Data Type Mismatches

**Problem:** Frontend expects number, backend sends string

**Example:**
```typescript
// Backend sends: { id: "123" }
// Frontend expects: { id: 123 }
```

**Solution:** Add type coercion in mappers:
```typescript
export function mapLegacyData(data: any) {
  return {
    id: Number(data.id), // Convert string to number
    count: parseInt(data.count, 10),
    // ...
  };
}
```

---

### 4. Not Handling Empty/Null Data

**Problem:** App crashes when optional fields are missing

**Solution:** Use optional chaining and fallbacks:
```typescript
export function mapLegacyUser(data: any) {
  return {
    name: data?.user_name || 'Unknown User',
    email: data?.email_address || '',
    phone: data?.phone_number ?? null, // Use ?? for null/undefined
    // ...
  };
}
```

---

### 5. Ignoring Error Responses

**Problem:** Generic "Something went wrong" messages

**Solution:** Parse and display specific errors:
```typescript
async function authenticatedFetch(url: string, options: RequestInit = {}) {
  const response = await fetch(url, options);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    
    // Display specific error message from backend
    const message = errorData.error || errorData.message || 'Request failed';
    throw new Error(message);
  }
  
  return response;
}
```

---

### 6. Not Invalidating Cached Queries

**Problem:** UI doesn't update after mutations

**Solution:** Always invalidate queries after mutations:
```typescript
const updateMutation = useMutation({
  mutationFn: updateTask,
  onSuccess: () => {
    // Invalidate and refetch
    queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
  },
});
```

---

### 7. Hard-Coding URLs

**Problem:** URLs scattered throughout code

**Solution:** Centralize in `API_CONFIG`:
```typescript
// ❌ Bad
fetch('http://backend.com/api/tasks');

// ✅ Good
fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.tasks}`);
```

---

## Support and Resources

### Documentation References

- **TanStack Query:** https://tanstack.com/query/latest/docs/react/overview
- **Vite Environment Variables:** https://vitejs.dev/guide/env-and-mode.html
- **TypeScript:** https://www.typescriptlang.org/docs/
- **Fetch API:** https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

### Debugging Tools

- **Browser DevTools Network Tab:** Monitor API calls and responses
- **React DevTools:** Inspect component state and props
- **TanStack Query DevTools:** Already included in the project (shows query cache)

### Getting Help

If you encounter issues during integration:

1. Check browser console for error messages
2. Review network tab for failed API calls
3. Compare API response format with expected format
4. Consult this troubleshooting guide
5. Test with Postman to isolate frontend vs backend issues

---

## Appendix A: Quick Reference Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for staging
npm run build -- --mode staging

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Run linter
npm run lint
```

---

## Appendix B: File Structure

```
project-root/
├── client/
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/          # Page components
│   │   ├── lib/            # Utilities
│   │   ├── config/         # Configuration files
│   │   │   └── api.config.ts   # API configuration
│   │   └── utils/
│   │       └── dataMappers.ts  # Data transformation
│   └── ...
├── .env.development         # Dev environment variables
├── .env.staging            # Staging environment variables
├── .env.production         # Production environment variables
└── package.json
```

---

## Appendix C: Contact Information

**Frontend Code Questions:**
- Check code comments in project files
- Review component documentation

**Backend Integration Questions:**
- Consult ACID backend API documentation
- Contact backend team for endpoint specifications

---

## Document History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | November 2024 | Initial document creation |

---

**End of Integration Guide**

For questions or clarifications about this guide, please consult with your development team or refer to the inline code comments in the project.