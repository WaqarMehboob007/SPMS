# Quick Start Guide - Satellite Program Management System

Get up and running in 2 minutes!

## 1. Install & Run

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open in browser
# http://localhost:3000
```

## 2. Login

**Automatically redirected to login page.** Use any demo account:

| Role | Email | Password |
|------|-------|----------|
| Director | rajesh.kumar@isro.gov.in | password123 |
| Manager | priya.sharma@isro.gov.in | password123 |
| Member | deepak.roy@isro.gov.in | password123 |

## 3. Explore Features

### Dashboard (Default Landing)
- Overview of all projects
- Team member count
- Critical risks
- Budget status
- Click any card to go to that module

### Projects Module
- View all 3 satellite projects
- Click project name to see details
- 4 tabs: Milestones, Team, Budget, Documents
- Create new project with "New Project" button

### Tasks Module
- See all project tasks
- Filter by status: To Do, In Progress, Done
- Click check icon to mark complete
- Create new task

### Financial Planning
- Budget overview charts
- Project-wise budget breakdown
- Interactive visualizations

### Risks Management
- Risk matrix with probability vs impact
- Risk severity levels
- Mitigation strategies

### Team / Resources
- Team member profiles
- Skills and experience info
- Location and contact details

### AI Assistant
- Chat interface for insights
- Ask about delays, budget, risks
- Get recommendations

### Admin Settings
- Export data to JSON
- View system status
- Clear cache

## 4. Key Features to Try

### ✅ Create a Project
1. Go to Projects
2. Click "New Project" button
3. Fill form and submit
4. See it added to projects list

### ✅ Create a Task
1. Go to Tasks
2. Click "New Task" button
3. Assign to team member
4. Set priority and due date
5. Submit

### ✅ Update Task Status
1. Go to Tasks
2. Click check icon (✓) to mark done
3. Status changes: To Do → In Progress → Done

### ✅ View Project Details
1. Go to Projects
2. Click on any project name
3. Explore 4 tabs with detailed info
4. See budget charts and team assignments

### ✅ Check Notifications
1. Click bell icon (🔔) in header
2. See alerts and issues
3. Click alert to see details
4. Update status: Open → In Progress → Resolved

### ✅ Toggle Theme
1. Click sun/moon icon in header
2. Switch between Dark and Light mode
3. Changes persist on refresh

### ✅ Ask AI Assistant
1. Go to AI Assistant
2. Type: "What are the project delays?"
3. Get intelligent response with recommendations

### ✅ Export Data
1. Go to Admin Settings
2. Click "Export Data" button
3. Download JSON backup file

## 5. Navigation Guide

```
Login Page
  ↓
Dashboard
  ├─ Projects Module
  │   ├─ Projects List
  │   └─ Project Details (4 tabs)
  ├─ Tasks Module
  │   └─ Task List
  ├─ Team / Resources
  ├─ Financial Planning
  ├─ Risks & Alerts
  ├─ AI Assistant
  └─ Admin Settings
```

## 6. Mock Data Included

The system comes with complete mock data:

- **3 Projects**: Chandrayaan-4, ADITYA-L1, GAGAN
- **6 Team Members**: Various roles
- **10+ Tasks**: Different statuses
- **4 Risks**: Critical to Low severity
- **4 Alerts**: Different types
- **3 Financial Records**: Budget tracking

## 7. Useful Tips

1. **Search Projects** - Use search box to filter projects
2. **Filter Tasks** - Click status buttons to filter tasks
3. **Responsive Design** - Works on mobile and tablet
4. **Persistent Data** - All changes saved in browser
5. **No Backend Needed** - Fully functional offline
6. **Export Backup** - Admin Settings → Export Data
7. **Clear Cache** - Admin Settings → Clear Cache (removes all data)

## 8. Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Focus input | Tab |
| Submit form | Enter |
| Close modal | Esc |
| Scroll page | Space |

## 9. Common Tasks

### View Project Milestones
Projects → Click project name → Milestones tab

### See Team Members
Projects → Click project name → Team Members tab

### Check Financial Status
Financial Planning → View budget breakdown

### Analyze Risks
Risks & Alerts → View risk matrix

### Get Insights
AI Assistant → Ask questions

### Manage Users
Admin Settings → View user list (future feature)

## 10. Troubleshooting

**Can't login?**
- Check email is exactly: `rajesh.kumar@isro.gov.in`
- Password is: `password123`
- Make sure cookies are enabled

**Data lost on refresh?**
- Clear Cache was used
- Data should persist in localStorage
- Check browser's localStorage limit

**Theme not changing?**
- Refresh page if theme doesn't apply
- Check browser supports localStorage

**Components not loading?**
- Hard refresh (Ctrl+F5 or Cmd+Shift+R)
- Clear browser cache
- Check console for errors

## 11. Building for Production

```bash
# Build
pnpm build

# Start production server
pnpm start

# Optimized bundle ready for deployment
```

## 12. Deployment Options

- **Vercel** (Recommended) - One-click deploy
- **Netlify** - Connect GitHub repo
- **AWS** - EC2 or Amplify
- **Docker** - Containerize for any host
- **Self-hosted** - Any Node.js server

---

**Ready to explore?** Open http://localhost:3000 and start using the system!

For detailed documentation, see `README.md` and `IMPLEMENTATION_SUMMARY.md`.
