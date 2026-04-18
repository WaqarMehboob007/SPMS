/**
 * Constants and Mock Data
 * 
 * Purpose: Centralized storage for application constants, mock data, and configuration values
 * 
 * This file contains:
 * 1. MOCK_USERS - System users with roles and identities
 * 2. MOCK_PROJECTS - Sample satellite projects with milestones and team assignments
 * 3. MOCK_TASKS - Work tasks assigned to team members
 * 4. MOCK_RISKS - Project risks with probability and impact assessment
 * 5. MOCK_ALERTS - System alerts and notifications
 * 6. MOCK_FINANCIAL - Financial records with budget and expenditure tracking
 * 7. NAVIGATION_ITEMS - Menu structure for the application
 * 8. STATUS/PRIORITY/SEVERITY_COLORS - UI color mappings for different statuses
 * 
 * NOTE: All data is mock/demo data. In production, this should be replaced with:
 * - API calls to a backend server
 * - Database queries
 * - Real authentication tokens
 */

import { User, Project, Task, Risk, Alert, Milestone, ProjectMember, FinancialRecord } from './types';

// ============================================================================
// MOCK USER DATA
// ============================================================================

/**
 * MOCK_USERS - Sample users for the system
 * 
 * Contains 6 users with different roles:
 * - 1 Admin
 * - 1 Program Director  
 * - 2 Project Managers
 * - 2 Team Members
 * 
 * Default login credentials (demo only):
 * email: any user's email from MOCK_USERS
 * password: 'password123'
 * 
 * Users are assigned to projects as Directors, Coordinators, or Team Members
 */
export const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'rajesh.kumar@isro.gov.in',
    name: 'Rajesh Kumar',
    role: 'program_director',
    phone: '+91-80-26916000',
    location: 'Bengaluru, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh'
  },
  {
    id: '2',
    email: 'priya.sharma@isro.gov.in',
    name: 'Priya Sharma',
    role: 'project_manager',
    phone: '+91-80-26916001',
    location: 'Bengaluru, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya'
  },
  {
    id: '3',
    email: 'amit.patel@isro.gov.in',
    name: 'Amit Patel',
    role: 'project_manager',
    phone: '+91-80-26916002',
    location: 'Ahmedabad, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Amit'
  },
  {
    id: '4',
    email: 'deepak.roy@isro.gov.in',
    name: 'Deepak Roy',
    role: 'team_member',
    phone: '+91-80-26916003',
    location: 'Thiruvananthapuram, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Deepak'
  },
  {
    id: '5',
    email: 'neha.singh@isro.gov.in',
    name: 'Neha Singh',
    role: 'team_member',
    phone: '+91-80-26916004',
    location: 'Delhi, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha'
  },
  {
    id: '6',
    email: 'admin@isro.gov.in',
    name: 'Admin User',
    role: 'admin',
    phone: '+91-80-26916099',
    location: 'Bengaluru, India',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
  }
];

// ============================================================================
// MOCK PROJECT DATA
// ============================================================================

/**
 * MOCK_PROJECTS - Sample satellite projects
 * 
 * Contains 3 satellite projects demonstrating various scenarios:
 * 
 * 1. Chandrayaan-4 Orbital Module (On-Track, 75% complete)
 *    - Indigenous project
 *    - Has team members and milestones
 *    - Shows normal project progress
 * 
 * 2. ADITYA-L1 Solar Payloads (Delayed, 45% complete)
 *    - Joint venture project
 *    - Demonstrates project delay with lag metrics
 *    - No team members assigned yet
 * 
 * 3. GAGAN Navigation (On-Track, 88% complete)
 *    - Outsourced project
 *    - Near completion
 *    - High budget utilization
 * 
 * Each project includes:
 * - Assigned Director and Coordinator
 * - Milestones with planned vs actual dates
 * - Team member assignments with roles
 * - Budget and expenditure tracking
 */
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-001',
    name: 'Chandrayaan-4 Orbital Module',
    status: 'on-track',
    progress: 75,
    director: MOCK_USERS[0],
    coordinator: MOCK_USERS[1],
    type: 'indigenous',
    approvedBudget: 500000000,
    expenditure: 375000000,
    startDate: new Date('2023-01-15'),
    endDate: new Date('2025-12-31'),
    description: 'Development and testing of lunar orbital module for Chandrayaan-4 mission',
    milestones: [
      {
        id: 'mile-001',
        projectId: 'proj-001',
        name: 'Design Phase Complete',
        plannedStart: new Date('2023-01-15'),
        plannedEnd: new Date('2023-06-30'),
        actualStart: new Date('2023-01-20'),
        actualEnd: new Date('2023-07-15'),
        completion: 100,
        lag: 15,
        remaining: 0
      },
      {
        id: 'mile-002',
        projectId: 'proj-001',
        name: 'Manufacturing Phase',
        plannedStart: new Date('2023-07-01'),
        plannedEnd: new Date('2024-12-31'),
        actualStart: new Date('2023-07-20'),
        actualEnd: undefined,
        completion: 65,
        lag: 20,
        remaining: 215
      }
    ],
    teamMembers: [
      {
        id: 'tmem-001',
        projectId: 'proj-001',
        userId: '1',
        user: MOCK_USERS[0],
        yearsExperience: 15,
        spsScale: 'SPS-08',
        incentives: { count: 2, amount: 50000 },
        foreignVisits: { number: 3, days: 45, countries: ['USA', 'France'], expenses: 200000 },
        sponsorships: 1,
        maxQualification: 'Ph.D. Aerospace Engineering',
        role: 'Director'
      },
      {
        id: 'tmem-002',
        projectId: 'proj-001',
        userId: '2',
        user: MOCK_USERS[1],
        yearsExperience: 10,
        spsScale: 'SPS-07',
        incentives: { count: 1, amount: 30000 },
        foreignVisits: { number: 1, days: 15, countries: ['Germany'], expenses: 80000 },
        sponsorships: 0,
        maxQualification: 'M.Tech Systems Engineering',
        role: 'Project Manager'
      }
    ]
  },
  {
    id: 'proj-002',
    name: 'ADITYA-L1 Solar Payloads',
    status: 'delayed',
    progress: 45,
    director: MOCK_USERS[2],
    coordinator: MOCK_USERS[3],
    type: 'joint',
    approvedBudget: 300000000,
    expenditure: 135000000,
    startDate: new Date('2023-03-01'),
    endDate: new Date('2025-06-30'),
    description: 'Development of advanced solar observation payloads for ADITYA-L1 mission',
    milestones: [
      {
        id: 'mile-003',
        projectId: 'proj-002',
        name: 'Payload Specification',
        plannedStart: new Date('2023-03-01'),
        plannedEnd: new Date('2023-09-30'),
        actualStart: new Date('2023-03-15'),
        actualEnd: new Date('2024-01-20'),
        completion: 100,
        lag: 112,
        remaining: 0
      },
      {
        id: 'mile-004',
        projectId: 'proj-002',
        name: 'Prototype Development',
        plannedStart: new Date('2023-10-01'),
        plannedEnd: new Date('2024-12-31'),
        actualStart: new Date('2024-02-01'),
        actualEnd: undefined,
        completion: 35,
        lag: 30,
        remaining: 300
      }
    ],
    teamMembers: []
  },
  {
    id: 'proj-003',
    name: 'GPS-Aided Geo Augmented Navigation (GAGAN)',
    status: 'on-track',
    progress: 88,
    director: MOCK_USERS[0],
    coordinator: MOCK_USERS[4],
    type: 'outsourced',
    approvedBudget: 450000000,
    expenditure: 396000000,
    startDate: new Date('2022-01-10'),
    endDate: new Date('2025-03-31'),
    description: 'Expansion and optimization of GAGAN navigation system',
    milestones: [],
    teamMembers: []
  }
];

// ============================================================================
// MOCK TASK DATA
// ============================================================================

/**
 * MOCK_TASKS - Sample tasks/action items
 * 
 * Contains 4 tasks demonstrating different workflow states:
 * 1. In-Progress task: High priority, assigned to Priya Sharma
 * 2. Todo task: High priority, unstarted
 * 3. Todo task: Medium priority, budget-related
 * 4. Done task: Medium priority, completed
 * 
 * Tasks are linked to projects and assigned users
 * Each has priority level, due date, and status
 */
export const MOCK_TASKS: Task[] = [
  {
    id: 'task-001',
    title: 'Complete structural analysis report',
    description: 'Finalize the structural analysis of the orbital module',
    assignedTo: MOCK_USERS[1],
    assignedToId: '2',
    projectId: 'proj-001',
    status: 'in-progress',
    priority: 'high',
    dueDate: new Date('2024-05-15'),
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-10')
  },
  {
    id: 'task-002',
    title: 'Payload integration testing',
    description: 'Integration testing of solar payloads with spacecraft',
    assignedTo: MOCK_USERS[2],
    assignedToId: '3',
    projectId: 'proj-002',
    status: 'todo',
    priority: 'high',
    dueDate: new Date('2024-06-30'),
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-01')
  },
  {
    id: 'task-003',
    title: 'Budget review and reconciliation',
    description: 'Review Q2 budget utilization and prepare variance report',
    assignedTo: MOCK_USERS[3],
    assignedToId: '4',
    projectId: 'proj-001',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date('2024-05-20'),
    createdAt: new Date('2024-05-05'),
    updatedAt: new Date('2024-05-05')
  },
  {
    id: 'task-004',
    title: 'Update procurement schedule',
    description: 'Revise long-lead item procurement timeline',
    assignedTo: MOCK_USERS[4],
    assignedToId: '5',
    projectId: 'proj-002',
    status: 'done',
    priority: 'medium',
    dueDate: new Date('2024-05-10'),
    createdAt: new Date('2024-04-20'),
    updatedAt: new Date('2024-05-08')
  }
];

// ============================================================================
// MOCK RISK DATA
// ============================================================================

/**
 * MOCK_RISKS - Project risks with risk assessment
 * 
 * Contains 4 identified risks across projects:
 * 1. Supply chain delays - CRITICAL priority (prob=4, impact=5)
 * 2. Budget overrun - HIGH priority
 * 3. Schedule slippage - HIGH priority
 * 4. Resource constraints - MEDIUM priority
 * 
 * Risk Assessment Scale:
 * - Probability: 1-5 (1=Very Low, 5=Very High)
 * - Impact: 1-5 (1=Very Low, 5=Very High)
 * - Severity: Calculated based on probability × impact
 * 
 * Each risk has owner, mitigation strategy, and status tracking
 */
export const MOCK_RISKS: Risk[] = [
  {
    id: 'risk-001',
    title: 'Supply chain delays affecting component delivery',
    description: 'Critical components from international suppliers may be delayed due to geopolitical issues',
    projectId: 'proj-001',
    probability: 4,
    impact: 5,
    severity: 'critical',
    status: 'open',
    owner: MOCK_USERS[0],
    mitigation: 'Identified alternate suppliers, placed orders with backup vendors',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-05-10')
  },
  {
    id: 'risk-002',
    title: 'Budget overrun in manufacturing phase',
    description: 'Increased manufacturing costs may exceed approved budget allocation',
    projectId: 'proj-001',
    probability: 3,
    impact: 4,
    severity: 'high',
    status: 'in-progress',
    owner: MOCK_USERS[1],
    mitigation: 'Negotiating with vendors, exploring cost optimization',
    createdAt: new Date('2024-04-01'),
    updatedAt: new Date('2024-05-12')
  },
  {
    id: 'risk-003',
    title: 'Schedule slippage due to testing delays',
    description: 'Extended testing cycle may push project completion beyond planned dates',
    projectId: 'proj-002',
    probability: 4,
    impact: 3,
    severity: 'high',
    status: 'open',
    owner: MOCK_USERS[2],
    mitigation: 'Parallelize testing activities, increase testing resources',
    createdAt: new Date('2024-04-20'),
    updatedAt: new Date('2024-05-09')
  },
  {
    id: 'risk-004',
    title: 'Resource availability constraints',
    description: 'Key specialized personnel may not be available for entire project duration',
    projectId: 'proj-002',
    probability: 2,
    impact: 3,
    severity: 'medium',
    status: 'open',
    owner: MOCK_USERS[3],
    mitigation: 'Cross-training team members, maintaining resource pool',
    createdAt: new Date('2024-05-01'),
    updatedAt: new Date('2024-05-01')
  }
];

// ============================================================================
// MOCK ALERT DATA
// ============================================================================

/**
 * MOCK_ALERTS - System alerts requiring attention
 * 
 * Contains 4 alerts of different types:
 * 1. Delay Alert: Manufacturing phase delay (HIGH)
 * 2. Budget Alert: Budget utilization tracking (MEDIUM)
 * 3. Risk Alert: Critical supply chain issue (CRITICAL)
 * 4. Resource Alert: Team allocation (MEDIUM, resolved)
 * 
 * Alert Types:
 * - delay: Project or milestone delays
 * - budget: Budget-related issues
 * - risk: Risk escalation
 * - resource: Team/resource availability
 * 
 * Alerts are assigned to specific users for action
 */
export const MOCK_ALERTS: Alert[] = [
  {
    id: 'alert-001',
    title: 'Chandrayaan-4 Project Delay',
    description: 'Manufacturing phase is 20 days behind schedule. Recommend acceleration plan review.',
    type: 'delay',
    severity: 'high',
    status: 'open',
    assignedTo: MOCK_USERS[0],
    projectId: 'proj-001',
    createdAt: new Date('2024-05-10'),
    updatedAt: new Date('2024-05-10')
  },
  {
    id: 'alert-002',
    title: 'ADITYA-L1 Budget Alert',
    description: 'Budget utilization at 45%. Current run rate indicates potential overspend by Q3.',
    type: 'budget',
    severity: 'medium',
    status: 'open',
    assignedTo: MOCK_USERS[1],
    projectId: 'proj-002',
    createdAt: new Date('2024-05-11'),
    updatedAt: new Date('2024-05-11')
  },
  {
    id: 'alert-003',
    title: 'Critical Risk in Chandrayaan-4',
    description: 'Supply chain risk escalated. Vendor availability is critical. Immediate action required.',
    type: 'risk',
    severity: 'critical',
    status: 'in-progress',
    assignedTo: MOCK_USERS[2],
    projectId: 'proj-001',
    createdAt: new Date('2024-05-12'),
    updatedAt: new Date('2024-05-13')
  },
  {
    id: 'alert-004',
    title: 'Resource Allocation Issue',
    description: 'GAGAN project requires 3 additional team members by June. Identify and allocate.',
    type: 'resource',
    severity: 'medium',
    status: 'resolved',
    projectId: 'proj-003',
    createdAt: new Date('2024-04-28'),
    updatedAt: new Date('2024-05-05')
  }
];

// ============================================================================
// MOCK FINANCIAL DATA
// ============================================================================

/**
 * MOCK_FINANCIAL - Financial records for projects
 * 
 * Contains 3 financial records matching the projects:
 * 
 * 1. Chandrayaan-4 (75% utilization)
 *    - Budget demand: ₹520 Cr
 *    - Approved budget: ₹500 Cr
 *    - Released: ₹375 Cr
 *    - Expenditure: ₹375 Cr
 * 
 * 2. ADITYA-L1 (45% utilization)
 *    - Budget demand: ₹310 Cr
 *    - Approved budget: ₹300 Cr
 *    - Released: ₹135 Cr
 *    - Expenditure: ₹135 Cr
 * 
 * 3. GAGAN (88% utilization)
 *    - Budget demand: ₹460 Cr
 *    - Approved budget: ₹450 Cr
 *    - Released: ₹396 Cr
 *    - Expenditure: ₹396 Cr
 * 
 * Each record includes:
 * - Budget allocation breakdown (local vs foreign)
 * - LC (Letter of Credit) openings
 * - Bank balance and guarantees
 * - Milestone payment schedules
 * - Currency conversion rates
 */
export const MOCK_FINANCIAL: FinancialRecord[] = [
  {
    id: 'fin-001',
    projectId: 'proj-001',
    projectName: 'Chandrayaan-4 Orbital Module',
    approvedBudget: 500000000,
    budgetDemand: 520000000,
    budgetRelease: 375000000,
    releaseDate: new Date('2024-05-01'),
    currencyType: 'local',
    budgetAllocation: 500000000,
    expenditure: 375000000,
    recurringExpenditure: 45000000,
    projectWiseExpenditure: 375000000,
    milestoneMilestonePaymentDue: 85000000,
    milestoneCompletionDates: [new Date('2023-07-15'), new Date('2024-12-31')],
    acceptanceCertificates: 2,
    commitments: { local: 420000000, foreign: 95000000 },
    lcOpenings: 8,
    bankBalance: 125000000,
    utilizationPercent: 75,
    utilizationPlan: 'Manufacturing phase scaling, integration testing setup',
    firmCommitments: 450000000,
    dollarConversionRate: 83.5,
    bankGuaranteeAmount: 50000000
  },
  {
    id: 'fin-002',
    projectId: 'proj-002',
    projectName: 'ADITYA-L1 Solar Payloads',
    approvedBudget: 300000000,
    budgetDemand: 310000000,
    budgetRelease: 135000000,
    releaseDate: new Date('2024-04-15'),
    currencyType: 'mixed',
    budgetAllocation: 300000000,
    expenditure: 135000000,
    recurringExpenditure: 18000000,
    projectWiseExpenditure: 135000000,
    milestoneMilestonePaymentDue: 75000000,
    milestoneCompletionDates: [new Date('2024-01-20'), new Date('2024-12-31')],
    acceptanceCertificates: 1,
    commitments: { local: 250000000, foreign: 60000000 },
    lcOpenings: 5,
    bankBalance: 165000000,
    utilizationPercent: 45,
    utilizationPlan: 'Prototype development, testing facility setup',
    firmCommitments: 280000000,
    dollarConversionRate: 83.5,
    bankGuaranteeAmount: 35000000
  },
  {
    id: 'fin-003',
    projectId: 'proj-003',
    projectName: 'GPS-Aided Geo Augmented Navigation (GAGAN)',
    approvedBudget: 450000000,
    budgetDemand: 460000000,
    budgetRelease: 396000000,
    releaseDate: new Date('2024-03-01'),
    currencyType: 'local',
    budgetAllocation: 450000000,
    expenditure: 396000000,
    recurringExpenditure: 52000000,
    projectWiseExpenditure: 396000000,
    milestoneMilestonePaymentDue: 42000000,
    milestoneCompletionDates: [new Date('2024-06-30'), new Date('2025-03-31')],
    acceptanceCertificates: 3,
    commitments: { local: 420000000, foreign: 45000000 },
    lcOpenings: 6,
    bankBalance: 54000000,
    utilizationPercent: 88,
    utilizationPlan: 'Optimization phase, ground station expansion',
    firmCommitments: 430000000,
    dollarConversionRate: 83.5,
    bankGuaranteeAmount: 45000000
  }
];

// ============================================================================
// NAVIGATION CONFIGURATION
// ============================================================================

/**
 * NAVIGATION_ITEMS - Main application menu items
 * 
 * Purpose: Configure the sidebar navigation menu structure
 * 
 * Contains 8 main sections:
 * 1. Dashboard - Overview and metrics
 * 2. Projects - Project management CRUD
 * 3. Tasks - Task/action item management
 * 4. Team/Resources - Team member allocation
 * 5. Financial Planning - Budget and financial tracking
 * 6. Risks & Alerts - Risk management and alerts
 * 7. AI Assistant - AI-powered assistance (future)
 * 8. Admin Settings - System administration
 * 
 * Each item has: label, href (route), and icon name from lucide-react
 */
export const NAVIGATION_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Projects', href: '/projects', icon: 'Briefcase' },
  { label: 'Tasks', href: '/tasks', icon: 'CheckSquare' },
  { label: 'Team / Resources', href: '/team', icon: 'Users' },
  { label: 'Financial Planning', href: '/financial-planning', icon: 'TrendingUp' },
  { label: 'Risks & Alerts', href: '/risks', icon: 'AlertCircle' },
  { label: 'AI Assistant', href: '/ai-assistant', icon: 'Zap' },
  { label: 'Admin Settings', href: '/admin', icon: 'Settings' }
];

// ============================================================================
// UI COLOR MAPPINGS
// ============================================================================

/**
 * STATUS_COLORS - Color scheme for project status badges
 * 
 * Purpose: Provides consistent visual styling for different project statuses
 * 
 * Statuses:
 * - on-track: Green - Project proceeding normally
 * - delayed: Red - Project is behind schedule
 * - at-risk: Amber - Project is at risk of failure
 * 
 * Color structure includes:
 * - bg: Background color class (light and dark mode)
 * - text: Text color class (light and dark mode)
 * - border: Border color class (light and dark mode)
 */
export const STATUS_COLORS = {
  'on-track': { bg: 'bg-emerald-50 dark:bg-emerald-950', text: 'text-emerald-700 dark:text-emerald-300', border: 'border-emerald-200 dark:border-emerald-800' },
  'delayed': { bg: 'bg-red-50 dark:bg-red-950', text: 'text-red-700 dark:text-red-300', border: 'border-red-200 dark:border-red-800' },
  'at-risk': { bg: 'bg-amber-50 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-800' }
};

/**
 * PRIORITY_COLORS - Color scheme for task priority levels
 * 
 * Purpose: Visual distinction for task priorities in lists and tables
 * 
 * Priorities:
 * - high: Red - Urgent tasks requiring immediate attention
 * - medium: Amber - Standard priority tasks
 * - low: Blue - Lower priority, can be deferred
 * 
 * Color structure:
 * - bg: Background color (light and dark mode)
 * - text: Text color (light and dark mode)
 */
export const PRIORITY_COLORS = {
  'high': { bg: 'bg-red-50 dark:bg-red-950', text: 'text-red-700 dark:text-red-300' },
  'medium': { bg: 'bg-amber-50 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300' },
  'low': { bg: 'bg-blue-50 dark:bg-blue-950', text: 'text-blue-700 dark:text-blue-300' }
};

/**
 * SEVERITY_COLORS - Color scheme for alert and risk severity levels
 * 
 * Purpose: Visual indicator for alert and risk severity
 * 
 * Levels (in order of urgency):
 * - critical: Red - Requires immediate action
 * - high: Orange - Important, needs attention soon
 * - medium: Amber - Standard priority
 * - low: Blue - Informational
 * 
 * Color structure:
 * - bg: Container background (light and dark mode)
 * - text: Text color (light and dark mode)
 * - badge: Badge background for highlighting
 */
export const SEVERITY_COLORS = {
  'critical': { bg: 'bg-red-50 dark:bg-red-950', text: 'text-red-700 dark:text-red-300', badge: 'bg-red-600 dark:bg-red-500' },
  'high': { bg: 'bg-orange-50 dark:bg-orange-950', text: 'text-orange-700 dark:text-orange-300', badge: 'bg-orange-600 dark:bg-orange-500' },
  'medium': { bg: 'bg-amber-50 dark:bg-amber-950', text: 'text-amber-700 dark:text-amber-300', badge: 'bg-amber-600 dark:bg-amber-500' },
  'low': { bg: 'bg-blue-50 dark:bg-blue-950', text: 'text-blue-700 dark:text-blue-300', badge: 'bg-blue-600 dark:bg-blue-500' }
};
