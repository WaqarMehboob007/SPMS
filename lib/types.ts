/**
 * TypeScript Type Definitions
 * 
 * Purpose: Centralized type definitions for the entire Satellite Program Management System
 * This file defines all core data structures used throughout the application
 * 
 * Categories:
 * 1. User & Authentication
 * 2. Projects & Milestones
 * 3. Team Management
 * 4. Tasks & Workflows
 * 5. Financial Management
 * 6. Risk Management
 * 7. Alerts & Notifications
 * 8. Forms & Dashboard
 */

// ============================================================================
// USER & AUTHENTICATION TYPES
// ============================================================================

/**
 * User Interface
 * Represents a user in the system with role-based access
 * 
 * @property {string} id - Unique user identifier
 * @property {string} email - User's email address (unique)
 * @property {string} name - User's full name
 * @property {string} role - User's role determining permissions:
 *   - admin: Full system access
 *   - program_director: Program-level oversight
 *   - project_manager: Project creation and management
 *   - team_member: Regular team member
 * @property {string} [avatar] - Optional URL to user's profile picture
 * @property {string} [phone] - Optional phone number
 * @property {string} [location] - Optional location/office
 */
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'program_director' | 'project_manager' | 'team_member';
  avatar?: string;
  phone?: string;
  location?: string;
}

// ============================================================================
// PROJECT TYPES
// ============================================================================

/**
 * Project Interface
 * Represents a satellite project with comprehensive management data
 * 
 * Purpose: Core entity for project tracking including milestones, team, budget
 * 
 * @property {string} id - Unique project identifier
 * @property {string} name - Project name (e.g., "Chandrayaan-4")
 * @property {string} status - Project health status:
 *   - on-track: Project proceeding as planned
 *   - delayed: Behind schedule
 *   - at-risk: At risk of failure
 * @property {number} progress - Completion percentage (0-100)
 * @property {User} director - Project Director assigned to this project
 * @property {User} coordinator - Project Coordinator
 * @property {string} type - Project classification:
 *   - indigenous: Developed in-house
 *   - outsourced: Outsourced to external party
 *   - joint: Joint venture with other organizations
 *   - ait: AIT (Advanced Technology) project
 * @property {number} approvedBudget - Approved budget in rupees
 * @property {number} expenditure - Current expenditure amount
 * @property {Date} startDate - Project start date
 * @property {Date} endDate - Expected project completion date
 * @property {string} [description] - Detailed project description
 * @property {Milestone[]} milestones - Array of project milestones
 * @property {ProjectMember[]} teamMembers - Array of team members assigned
 */
export interface Project {
  id: string;
  name: string;
  status: 'on-track' | 'delayed' | 'at-risk';
  progress: number; // 0-100
  director: User;
  coordinator: User;
  type: 'indigenous' | 'outsourced' | 'joint' | 'ait';
  approvedBudget: number;
  expenditure: number;
  startDate: Date;
  endDate: Date;
  description?: string;
  milestones: Milestone[];
  teamMembers: ProjectMember[];
}

/**
 * Milestone Interface
 * Represents a major project milestone/phase
 * 
 * Purpose: Track project progress through planned and actual dates
 * Allows comparison between planned vs actual execution
 * 
 * @property {string} id - Unique milestone identifier
 * @property {string} projectId - Reference to parent project
 * @property {string} name - Milestone name (e.g., "Design Phase Complete")
 * @property {Date} plannedStart - Planned start date
 * @property {Date} plannedEnd - Planned completion date
 * @property {Date} [actualStart] - Actual start date (if started)
 * @property {Date} [actualEnd] - Actual completion date (if completed)
 * @property {number} completion - Completion percentage (0-100)
 * @property {number} [lag] - Number of days behind schedule (if delayed)
 * @property {number} [remaining] - Days remaining to completion
 * @property {Date} [estimatedCompletion] - Estimated completion considering current progress
 */
export interface Milestone {
  id: string;
  projectId: string;
  name: string;
  plannedStart: Date;
  plannedEnd: Date;
  actualStart?: Date;
  actualEnd?: Date;
  completion: number; // 0-100
  lag?: number;
  remaining?: number;
  estimatedCompletion?: Date;
}

// ============================================================================
// TEAM MANAGEMENT TYPES
// ============================================================================

/**
 * ProjectMember Interface
 * Represents a team member assigned to a specific project
 * 
 * Purpose: Track individual project assignments with roles, incentives, and visits
 * 
 * @property {string} id - Unique assignment identifier
 * @property {string} projectId - Reference to assigned project
 * @property {string} userId - Reference to user assigned
 * @property {User} user - User object for this assignment
 * @property {number} yearsExperience - Team member's experience in years
 * @property {string} spsScale - SPS pay scale assignment (SPS-01 to SPS-14)
 *   SPS = Standard Pay Scale used in government organizations
 * @property {object} incentives - Incentive structure
 *   - count: Number of incentives received
 *   - amount: Total incentive amount in rupees
 * @property {object} foreignVisits - International travel record
 *   - number: Number of foreign visits
 *   - days: Total days spent abroad
 *   - countries: List of visited countries
 *   - expenses: Total expenses for foreign visits
 * @property {number} sponsorships - Number of sponsorships/grants received
 * @property {string} maxQualification - Highest educational qualification
 * @property {string} role - Role in this project (e.g., "Lead Engineer")
 */
export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  user: User;
  yearsExperience: number;
  spsScale: 'SPS-01' | 'SPS-02' | 'SPS-03' | 'SPS-04' | 'SPS-05' | 'SPS-06' | 'SPS-07' | 'SPS-08' | 'SPS-09' | 'SPS-10' | 'SPS-11' | 'SPS-12' | 'SPS-13' | 'SPS-14';
  incentives: {
    count: number;
    amount: number;
  };
  foreignVisits: {
    number: number;
    days: number;
    countries: string[];
    expenses: number;
  };
  sponsorships: number;
  maxQualification: string;
  role: string;
}

/**
 * TeamMember Interface (Global)
 * Represents a global team member (not project-specific)
 * 
 * Purpose: Track overall team roster with availability and project assignments
 * 
 * @property {string} id - Unique team member identifier
 * @property {User} user - Reference to the user
 * @property {number} experience - Years of experience
 * @property {string} role - Organizational role
 * @property {string} spsScale - SPS pay scale
 * @property {string} availability - Current availability status
 * @property {string[]} projectIds - Projects currently assigned to
 */
export interface TeamMember {
  id: string;
  user: User;
  experience: number;
  role: string;
  spsScale: string;
  availability: 'available' | 'busy' | 'on-leave';
  projectIds: string[];
}

// ============================================================================
// TASK & WORKFLOW TYPES
// ============================================================================

/**
 * Task Interface
 * Represents a task/action item in the system
 * 
 * Purpose: Track individual work items with assignment and status
 * 
 * @property {string} id - Unique task identifier
 * @property {string} title - Task title/name
 * @property {string} description - Detailed task description
 * @property {User} assignedTo - User assigned to this task
 * @property {string} assignedToId - User ID for this assignment
 * @property {string} [projectId] - Optional reference to parent project
 * @property {string} status - Task workflow status:
 *   - todo: Not started
 *   - in-progress: Currently being worked on
 *   - done: Completed
 * @property {string} priority - Task priority level
 * @property {Date} dueDate - Task completion deadline
 * @property {Date} createdAt - Task creation timestamp
 * @property {Date} updatedAt - Last modification timestamp
 */
export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: User;
  assignedToId: string;
  projectId?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'high' | 'medium' | 'low';
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// FINANCIAL TYPES
// ============================================================================

/**
 * FinancialRecord Interface
 * Comprehensive financial tracking for projects
 * 
 * Purpose: Manage budget allocation, expenditure, and financial commitments
 * 
 * @property {string} id - Unique financial record ID
 * @property {string} projectId - Reference to project
 * @property {string} projectName - Project name for reference
 * @property {number} approvedBudget - Total approved budget
 * @property {number} budgetDemand - Amount demanded/required
 * @property {number} budgetRelease - Amount released
 * @property {Date} releaseDate - Date budget was released
 * @property {string} currencyType - Currency: 'local' (INR) or 'foreign' (USD/other)
 * @property {number} budgetAllocation - Allocated amount
 * @property {number} expenditure - Amount spent to date
 * @property {number} recurringExpenditure - Recurring/monthly expenditure
 * @property {number} projectWiseExpenditure - Expenditure by project
 * @property {number} milestoneMilestonePaymentDue - Payment due at milestones
 * @property {Date[]} milestoneCompletionDates - Dates of milestone completions
 * @property {number} acceptanceCertificates - Count of acceptance certificates
 * @property {object} commitments - Financial commitments breakdown
 *   - local: Local currency commitments
 *   - foreign: Foreign currency commitments
 * @property {number} lcOpenings - LC (Letter of Credit) openings count
 * @property {number} bankBalance - Current bank balance
 * @property {number} utilizationPercent - Budget utilization percentage (0-100)
 * @property {string} utilizationPlan - Plan for budget utilization
 * @property {number} firmCommitments - Firm/committed amount
 * @property {number} dollarConversionRate - USD to INR conversion rate
 * @property {number} bankGuaranteeAmount - Bank guarantee amount
 */
export interface FinancialRecord {
  id: string;
  projectId: string;
  projectName: string;
  approvedBudget: number;
  budgetDemand: number;
  budgetRelease: number;
  releaseDate: Date;
  currencyType: 'local' | 'foreign';
  budgetAllocation: number;
  expenditure: number;
  recurringExpenditure: number;
  projectWiseExpenditure: number;
  milestoneMilestonePaymentDue: number;
  milestoneCompletionDates: Date[];
  acceptanceCertificates: number;
  commitments: {
    local: number;
    foreign: number;
  };
  lcOpenings: number;
  bankBalance: number;
  utilizationPercent: number;
  utilizationPlan: string;
  firmCommitments: number;
  dollarConversionRate: number;
  bankGuaranteeAmount: number;
}

// ============================================================================
// RISK MANAGEMENT TYPES
// ============================================================================

/**
 * Risk Interface
 * Represents identified project risks
 * 
 * Purpose: Track project risks with probability, impact, and mitigation
 * 
 * @property {string} id - Unique risk identifier
 * @property {string} title - Risk title
 * @property {string} description - Detailed risk description
 * @property {string} projectId - Reference to project
 * @property {number} probability - Probability of occurrence (1-5 scale)
 *   1: Very Low
 *   2: Low
 *   3: Medium
 *   4: High
 *   5: Very High
 * @property {number} impact - Potential impact if occurs (1-5 scale)
 *   Similar scale: 1=Very Low, 5=Very High
 * @property {string} severity - Calculated severity level
 * @property {string} status - Risk status
 * @property {User} owner - Risk owner responsible for mitigation
 * @property {string} mitigation - Mitigation strategy/plan
 * @property {Date} createdAt - Risk identification date
 * @property {Date} updatedAt - Last update date
 */
export interface Risk {
  id: string;
  title: string;
  description: string;
  projectId: string;
  probability: 1 | 2 | 3 | 4 | 5;
  impact: 1 | 2 | 3 | 4 | 5;
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved';
  owner: User;
  mitigation: string;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// ALERTING TYPES
// ============================================================================

/**
 * Alert Interface
 * Represents system alerts and notifications
 * 
 * Purpose: Track important alerts (delays, budget issues, risks, resources)
 * 
 * @property {string} id - Unique alert identifier
 * @property {string} title - Alert title
 * @property {string} description - Detailed description
 * @property {string} type - Alert category
 *   - delay: Project/task delay
 *   - budget: Budget-related issue
 *   - risk: Risk identified
 *   - resource: Resource availability issue
 * @property {string} severity - Alert importance level
 * @property {string} status - Alert handling status
 * @property {User} [assignedTo] - Optional user assigned to handle alert
 * @property {string} [projectId] - Optional project reference
 * @property {Date} createdAt - Alert creation time
 * @property {Date} updatedAt - Last update time
 */
export interface Alert {
  id: string;
  title: string;
  description: string;
  type: 'delay' | 'budget' | 'risk' | 'resource';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in-progress' | 'resolved';
  assignedTo?: User;
  projectId?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Notification Interface
 * Represents user notifications
 * 
 * Purpose: Track in-app notifications for user messaging
 * 
 * @property {string} id - Unique notification ID
 * @property {string} title - Notification title
 * @property {string} message - Notification message
 * @property {string} type - Notification type (info, success, warning, error)
 * @property {boolean} read - Read status
 * @property {Date} createdAt - Creation timestamp
 */
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: Date;
}

// ============================================================================
// FORM DATA TYPES
// ============================================================================

/**
 * ProjectFormData Interface
 * Data structure for project creation/editing forms
 * 
 * Purpose: Define form input validation and submission data
 */
export interface ProjectFormData {
  name: string;
  description: string;
  directorId: string;
  coordinatorId: string;
  type: 'indigenous' | 'outsourced' | 'joint' | 'ait';
  approvedBudget: number;
  startDate: Date;
  endDate: Date;
}

/**
 * TaskFormData Interface
 * Data structure for task creation/editing forms
 */
export interface TaskFormData {
  title: string;
  description: string;
  assignedToId: string;
  projectId?: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'high' | 'medium' | 'low';
  dueDate: Date;
}

/**
 * MilestoneFormData Interface
 * Data structure for milestone creation/editing forms
 */
export interface MilestoneFormData {
  name: string;
  plannedStart: Date;
  plannedEnd: Date;
  actualStart?: Date;
  actualEnd?: Date;
}

// ============================================================================
// AUTHENTICATION TYPES
// ============================================================================

/**
 * AuthState Interface
 * Represents the authentication state
 * 
 * Purpose: Track user authentication status and errors
 * Used in AuthContext for global auth state management
 * 
 * @property {User | null} user - Currently logged-in user or null
 * @property {boolean} isAuthenticated - Authentication flag
 * @property {boolean} loading - Loading state during auth operations
 * @property {string | null} error - Error message from failed auth attempt
 */
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

// ============================================================================
// DASHBOARD TYPES
// ============================================================================

/**
 * DashboardStats Interface
 * Summary statistics for dashboard display
 * 
 * Purpose: Provide high-level overview metrics
 * 
 * @property {number} activeProjects - Count of active projects
 * @property {number} totalTeamMembers - Total team members across all projects
 * @property {number} criticalRisks - Count of critical-level risks
 * @property {number} budgetUtilization - Budget utilization percentage
 * @property {number} completedTasks - Completed task count
 * @property {number} pendingTasks - Pending/open task count
 * @property {number} delayedProjects - Count of delayed projects
 */
export interface DashboardStats {
  activeProjects: number;
  totalTeamMembers: number;
  criticalRisks: number;
  budgetUtilization: number;
  completedTasks: number;
  pendingTasks: number;
  delayedProjects: number;
}
