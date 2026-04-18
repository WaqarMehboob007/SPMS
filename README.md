# Satellite Program Management & Decision Intelligence System

A production-grade enterprise web application for managing multiple satellite projects, with centralized financial planning, resource allocation, risk management, and decision support capabilities.

## Overview

This system serves as a comprehensive Program Office management platform for satellite projects, enabling:

- **Multi-Project Management**: Track multiple satellite programs with project hierarchy, milestones, and progress
- **Financial Planning**: Centralized budget management, allocation tracking, and utilization analysis
- **Resource Allocation**: Team member management with skills, experience, and allocation tracking
- **Risk & Alert Management**: Risk matrix analysis, severity tracking, and proactive mitigation
- **AI-Powered Insights**: Decision intelligence for delay analysis, risk assessment, and recommendations
- **Real-Time Monitoring**: Executive dashboards with KPIs and status indicators

## Technology Stack

### Frontend
- **Next.js 15** (App Router) - Modern React framework
- **React 19** - Latest UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **shadcn/ui** - High-quality UI components
- **Recharts** - Interactive data visualization
- **React Hook Form** - Efficient form handling
- **Zod** - Schema validation
- **next-themes** - Dark/Light mode support

### State Management
- **React Context API** - Authentication, theme, notifications
- **Custom Hooks** - Project, task, and financial data management
- **localStorage** - Persistent client-side storage with mock API

### Architecture
- **Component-Based** - Modular, reusable UI components
- **Page-Based Routing** - Next.js App Router for navigation
- **Custom Contexts** - Auth, Theme, Data management
- **Mock API Layer** - Simulated backend with localStorage persistence
- **Type-Safe** - Full TypeScript coverage

## Project Structure

```
satellite-program/
├── app/
│   ├── (auth)/               # Authentication pages
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/          # Protected dashboard pages
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── tasks/
│   │   ├── team/
│   │   ├── financial-planning/
│   │   ├── risks/
│   │   ├── ai-assistant/
│   │   ├── admin/
│   │   └── layout.tsx
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Redirect handler
│   └── globals.css           # Global styles
├── components/
│   ├── layout/               # Sidebar, Header, Navigation
│   ├── dashboard/            # Dashboard cards, alerts
│   ├── projects/             # Project CRUD, detail views
│   ├── tasks/                # Task management
│   ├── ui/                   # shadcn/ui components
│   └── ...
├── context/
│   ├── AuthContext.tsx       # Authentication state
│   └── ...
├── hooks/
│   ├── useProjects.ts
│   ├── useTasks.ts
│   ├── useLocalStorage.ts
│   └── ...
├── lib/
│   ├── types.ts              # TypeScript interfaces
│   ├── constants.ts          # Mock data & constants
│   ├── storage.ts            # localStorage utilities
│   └── utils.ts              # Helper functions
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.mjs
└── requirements.txt

```

## Features

### Core Modules

#### 1. **Dashboard (Executive View)**
- KPI cards: Active Projects, Team Members, Critical Risks, Budget Status
- Real-time alerts and notifications
- Clickable cards with drill-down navigation
- Interactive notifications dropdown

#### 2. **Project Management**
- Projects list with search and filtering
- Project details page with tabs:
  - **Milestones**: Planned vs Actual dates, lag calculation, progress tracking
  - **Team Members**: Resource allocation with skills and experience
  - **Financial Overview**: Budget utilization charts and metrics
  - **Documents**: Document management (placeholder)
- CRUD operations with modals
- Status indicators: On Track, Delayed, At Risk
- Budget tracking and progress visualization

#### 3. **Task Management**
- Task list with status filtering
- Priority levels: High, Medium, Low
- Task assignment to team members
- Status workflow: To Do → In Progress → Done
- Due date tracking with overdue alerts
- CRUD operations with modals

#### 4. **Financial Planning**
- Program-level budget overview
- Project-wise expenditure tracking
- Budget utilization charts
- Commitments and LC tracking
- Dollar conversion rates
- Bank balance and guarantees
- Utilization analysis and forecasting

#### 5. **Risk & Alerts Management**
- Risk matrix visualization (Probability vs Impact)
- Risk severity classification: Critical, High, Medium, Low
- Risk status tracking: Open, In Progress, Resolved
- Alert detail modals with status updates
- Mitigation strategy tracking

#### 6. **Team / Resources**
- Team member profiles with contact info
- Years of experience tracking
- SPS Scale classification (SPS-01 to SPS-14)
- Foreign visit tracking with countries and expenses
- Incentive and sponsorship records

#### 7. **AI Assistant**
- Conversational interface for decision support
- Delay analysis and recommendations
- Risk assessment and mitigation suggestions
- Budget forecasting and variance analysis
- Resource planning insights
- Mock responses based on query keywords

#### 8. **Admin Settings**
- System status monitoring
- Data backup and export functionality
- Cache management
- Audit logs
- Storage usage tracking

### User Interface Features

- **Dark/Light Theme Toggle**: Full theme switching with persistence
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Interactive Components**: Fully functional buttons, dropdowns, modals
- **Data Visualization**: Charts for budget, risk, and progress tracking
- **Status Indicators**: Color-coded badges for status and priority
- **Form Validation**: Client-side validation with clear error messages
- **Loading States**: Spinners and loading indicators
- **Toast Notifications**: Success, error, and info notifications
- **Accessibility**: WCAG 2.1 AA compliance, semantic HTML

## Getting Started

### Prerequisites
- Node.js 18+ (with pnpm, npm, yarn, or bun)
- No external API keys required (mock data only)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd satellite-program
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or: npm install, yarn install, bun install
   ```

3. **Run development server**
   ```bash
   pnpm dev
   # or: npm run dev, yarn dev, bun dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Demo Credentials

The system includes mock user accounts for testing:

```
Program Director:
- Email: rajesh.kumar@isro.gov.in
- Password: password123

Project Manager:
- Email: priya.sharma@isro.gov.in
- Password: password123

Team Member:
- Email: deepak.roy@isro.gov.in
- Password: password123

All demo accounts use password: password123
```

## Mock Data

The application comes pre-loaded with comprehensive mock data:

- **3 Satellite Projects**: Chandrayaan-4, ADITYA-L1, GAGAN
- **6 Team Members**: Different roles and experience levels
- **10+ Tasks**: Various statuses and priorities
- **4 Risks**: Critical, High, Medium severity levels
- **4 Alerts**: Different types and severities
- **3 Financial Records**: Budget and expenditure tracking

All data is stored in browser localStorage and persists across sessions.

## Features & Interactions

### Fully Functional Features

✅ **Authentication**
- Login/Register with mock validation
- Session persistence via context and localStorage
- Protected routes with automatic redirection
- Logout with session clearing

✅ **Dashboard**
- Clickable cards that route to respective modules
- Real-time stats calculation from data
- Alert notification system with detail modals
- Status update capabilities for alerts

✅ **Projects**
- Create new projects with form validation
- Edit project details
- Delete projects with confirmation
- View detailed project information
- 4 tabs with different views
- Progress visualization
- Budget tracking

✅ **Tasks**
- Create tasks with full form
- Filter by status (To Do, In Progress, Done)
- Mark tasks as complete
- Delete tasks with confirmation
- Priority and deadline tracking
- Overdue detection

✅ **Financial Planning**
- View budget allocation by project
- Interactive charts (bar charts, pie charts)
- Utilization percentage calculations
- Project-wise financial breakdown

✅ **Risks Management**
- Risk matrix visualization
- Risk severity assessment
- Status tracking and updates
- Mitigation strategy display

✅ **Team Management**
- Team member profiles
- Experience and qualification display
- Contact information
- SPS scale assignment

✅ **AI Assistant**
- Conversational chat interface
- Context-aware responses
- Recommendations based on data
- Real-time message updates

✅ **Admin Panel**
- Data export to JSON
- Cache management
- System status monitoring
- Audit log viewing

### Interactive Elements

- **All Buttons**: Fully functional with appropriate actions
- **Modals**: Create, edit, and delete operations
- **Dropdowns**: User menu, filters, selections
- **Navigation**: Full sidebar navigation to all pages
- **Theme Toggle**: Dark/Light mode switching
- **Notifications**: Toast notifications for actions
- **Forms**: Complete form validation and submission

## Development

### Build for Production

```bash
pnpm build
pnpm start
```

### Environment Variables

Create `.env.local` file (optional, defaults provided):

```env
NEXT_PUBLIC_APP_NAME=Satellite Program Management System
NODE_ENV=development
```

### Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Code quality checking
- **Prettier**: Code formatting (configured)
- **Accessibility**: WCAG 2.1 AA compliance
- **Responsiveness**: Mobile-first design

## Data Management

### localStorage Structure

The application uses browser localStorage for data persistence:

```
satellite_auth       # User authentication state
satellite_projects   # Project data
satellite_tasks      # Task data
satellite_risks      # Risk data
satellite_alerts     # Alert notifications
satellite_financial  # Financial records
satellite_theme      # Theme preference (dark/light)
```

### Data Export

Users can export all data as JSON from Admin Settings for backup purposes.

## Performance Optimizations

- Code splitting with dynamic imports
- Image optimization (next/image)
- CSS optimization with Tailwind
- Component memoization where needed
- Efficient state management
- localStorage caching

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

- Mock API with localStorage only (no real backend)
- File uploads simulated (not functional)
- PDF export not implemented
- Real-time collaboration not included
- Email notifications simulated only

## Future Enhancements

- Real backend API integration
- Database persistence (PostgreSQL/MongoDB)
- Real authentication (JWT/OAuth)
- File upload and storage
- Email notifications
- PDF report generation
- Real-time collaboration features
- Mobile app (React Native)
- Advanced analytics and reporting
- Integration with external tools

## License

[Specify your license here]

## Contact & Support

For issues, questions, or contributions, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: April 2026  
**Status**: Production-Ready Demo System
