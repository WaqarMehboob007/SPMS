/**
 * Email Notification Service
 * 
 * Purpose: Handle email notifications for system events
 * Provides mock email service for demonstration
 * Template system allows reusable email templates with variable substitution
 * 
 * TODO: In production, replace with:
 * - SendGrid
 * - AWS SES
 * - Mailgun
 * - Backend email API
 * 
 * Features:
 * - Template-based email generation
 * - Email queue management
 * - Delivery status tracking
 * - Variable substitution in templates
 * 
 * Events triggering emails:
 * - Project approval
 * - Project status changes
 * - Task assignments
 * - Alert creation
 * - Milestone completion
 */

/**
 * EmailNotification Interface
 * 
 * Represents a single email to be sent or record of sent email
 * 
 * @property {string} id - Unique email notification ID
 * @property {string} recipientEmail - Recipient's email address
 * @property {string} recipientName - Recipient's name (for personalization)
 * @property {string} subject - Email subject line
 * @property {string} templateType - Which template to use for this email
 * @property {Object} templateData - Variables to substitute in template
 * @property {string} status - Delivery status (pending, sent, failed)
 * @property {Date} [sentAt] - Timestamp when email was sent
 * @property {string} [error] - Error message if delivery failed
 */
export interface EmailNotification {
  id: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  templateType: 'project_approval' | 'project_status_change' | 'task_assigned' | 'alert_created' | 'milestone_completed';
  templateData: Record<string, any>;
  status: 'pending' | 'sent' | 'failed';
  sentAt?: Date;
  error?: string;
}

/**
 * EmailTemplate Interface
 * 
 * Defines structure of reusable email templates
 * 
 * @property {string} id - Unique template identifier
 * @property {string} name - Human-readable template name
 * @property {string} subject - Email subject with variable placeholders ({{varName}})
 * @property {string} htmlContent - HTML email body with variable placeholders
 * @property {string} textContent - Plain text version of email
 * @property {string[]} variables - List of variables used in this template
 */
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  htmlContent: string;
  textContent: string;
  variables: string[];
}

/**
 * EmailNotificationService - Mock email service class
 * 
 * Purpose: Queue and send emails with template substitution
 * 
 * In production, this would interface with a real email service
 * Currently provides demonstration/mock functionality
 */
class EmailNotificationService {
  // Queue of pending and sent emails
  private queue: EmailNotification[] = [];

  // Map of template ID to template definition
  /**
   * Email templates with variable placeholders
   * Each template has:
   * - HTML version for email clients
   * - Text version for fallback
   * - List of required variables
   */
  private templates: Map<string, EmailTemplate> = new Map([
    ['project_approval', {
      id: 'tpl_project_approval',
      name: 'Project Approval',
      subject: 'Project {{projectName}} Has Been Approved',
      htmlContent: `
        <h2>Project Approval Notification</h2>
        <p>Dear {{recipientName}},</p>
        <p>The project <strong>{{projectName}}</strong> has been approved.</p>
        <p><strong>Approved Budget:</strong> {{approvedBudget}}</p>
        <p><strong>Project Director:</strong> {{directorName}}</p>
        <p><strong>Approval Date:</strong> {{approvalDate}}</p>
        <p>Please log in to view more details.</p>
      `,
      textContent: `
        Project {{projectName}} has been approved.
        Approved Budget: {{approvedBudget}}
        Project Director: {{directorName}}
      `,
      variables: ['projectName', 'approvedBudget', 'directorName', 'approvalDate', 'recipientName']
    }],
    ['project_status_change', {
      id: 'tpl_project_status_change',
      name: 'Project Status Change',
      subject: 'Project {{projectName}} Status Changed to {{newStatus}}',
      htmlContent: `
        <h2>Project Status Update</h2>
        <p>Dear {{recipientName}},</p>
        <p>The project <strong>{{projectName}}</strong> status has changed.</p>
        <p><strong>Previous Status:</strong> {{oldStatus}}</p>
        <p><strong>New Status:</strong> {{newStatus}}</p>
        <p><strong>Current Progress:</strong> {{progress}}%</p>
        <p><strong>Updated At:</strong> {{updatedAt}}</p>
      `,
      textContent: `
        Project {{projectName}} status changed from {{oldStatus}} to {{newStatus}}.
        Current Progress: {{progress}}%
      `,
      variables: ['projectName', 'oldStatus', 'newStatus', 'progress', 'updatedAt', 'recipientName']
    }],
    ['task_assigned', {
      id: 'tpl_task_assigned',
      name: 'Task Assigned',
      subject: 'New Task Assigned: {{taskTitle}}',
      htmlContent: `
        <h2>Task Assignment</h2>
        <p>Dear {{recipientName}},</p>
        <p>A new task has been assigned to you: <strong>{{taskTitle}}</strong></p>
        <p><strong>Description:</strong> {{taskDescription}}</p>
        <p><strong>Priority:</strong> {{taskPriority}}</p>
        <p><strong>Due Date:</strong> {{dueDate}}</p>
        <p><strong>Project:</strong> {{projectName}}</p>
      `,
      textContent: `
        New task assigned: {{taskTitle}}
        Priority: {{taskPriority}}
        Due Date: {{dueDate}}
        Project: {{projectName}}
      `,
      variables: ['taskTitle', 'taskDescription', 'taskPriority', 'dueDate', 'projectName', 'recipientName']
    }],
    ['alert_created', {
      id: 'tpl_alert_created',
      name: 'Alert Created',
      subject: 'Alert: {{alertTitle}} - {{severity}}',
      htmlContent: `
        <h2>Critical Alert</h2>
        <p>Dear {{recipientName}},</p>
        <p>A new alert has been created: <strong>{{alertTitle}}</strong></p>
        <p><strong>Severity:</strong> {{severity}}</p>
        <p><strong>Description:</strong> {{alertDescription}}</p>
        <p><strong>Project:</strong> {{projectName}}</p>
        <p><strong>Created At:</strong> {{createdAt}}</p>
        <p>Please take immediate action if required.</p>
      `,
      textContent: `
        Alert: {{alertTitle}}
        Severity: {{severity}}
        Project: {{projectName}}
      `,
      variables: ['alertTitle', 'severity', 'alertDescription', 'projectName', 'createdAt', 'recipientName']
    }],
    ['milestone_completed', {
      id: 'tpl_milestone_completed',
      name: 'Milestone Completed',
      subject: 'Milestone {{milestoneName}} Completed Successfully',
      htmlContent: `
        <h2>Milestone Completion</h2>
        <p>Dear {{recipientName}},</p>
        <p>The milestone <strong>{{milestoneName}}</strong> has been completed successfully.</p>
        <p><strong>Project:</strong> {{projectName}}</p>
        <p><strong>Completion Date:</strong> {{completionDate}}</p>
        <p><strong>Planned End Date:</strong> {{plannedEndDate}}</p>
        <p>Congratulations on this achievement!</p>
      `,
      textContent: `
        Milestone {{milestoneName}} completed.
        Project: {{projectName}}
        Completion Date: {{completionDate}}
      `,
      variables: ['milestoneName', 'projectName', 'completionDate', 'plannedEndDate', 'recipientName']
    }]
  ]);

  /**
   * queueEmail - Queue an email for sending
   * 
   * Purpose: Add email to queue and start mock sending process
   * 
   * @param {EmailNotification} notification - Email data to send
   * @returns {EmailNotification} Created notification with id and status
   */
  queueEmail(notification: Omit<EmailNotification, 'id' | 'status' | 'sentAt'>) {
    // Create email notification with generated ID
    const emailNotification: EmailNotification = {
      ...notification,
      id: `email_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: 'pending'
    };
    
    // Add to queue
    this.queue.push(emailNotification);
    
    // Simulate async sending with a small delay
    setTimeout(() => this.sendEmail(emailNotification.id), 500);
    
    return emailNotification;
  }

  /**
   * sendEmail - Send email notification (mock implementation)
   */
  private sendEmail(notificationId: string) {
    const notification = this.queue.find(n => n.id === notificationId);
    if (!notification) return;

    try {
      // In production, this would make an API call to your email service
      // Example: await fetch('/api/emails/send', { method: 'POST', body: JSON.stringify(notification) })
      
      console.log('[EMAIL SERVICE] Sending email:', {
        to: notification.recipientEmail,
        subject: notification.subject,
        template: notification.templateType,
        timestamp: new Date().toISOString()
      });

      // Update notification status
      notification.status = 'sent';
      notification.sentAt = new Date();

      // Emit event or trigger webhook
      this.emitEvent('email.sent', notification);

    } catch (error) {
      notification.status = 'failed';
      notification.error = error instanceof Error ? error.message : 'Unknown error';
      this.emitEvent('email.failed', notification);
      console.error('[EMAIL SERVICE] Error sending email:', error);
    }
  }

  /**
   * Generate email content from template
   */
  generateEmailContent(templateType: string, data: Record<string, any>) {
    const template = this.templates.get(templateType);
    if (!template) {
      throw new Error(`Template not found: ${templateType}`);
    }

    let htmlContent = template.htmlContent;
    let subject = template.subject;

    // Replace all variables
    Object.entries(data).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      htmlContent = htmlContent.replace(regex, String(value));
      subject = subject.replace(regex, String(value));
    });

    return { subject, htmlContent };
  }

  /**
   * Send notification for project approval status change
   */
  notifyProjectApprovalChange(recipientEmail: string, recipientName: string, projectData: any) {
    const { subject, htmlContent } = this.generateEmailContent('project_approval', {
      ...projectData,
      recipientName
    });

    return this.queueEmail({
      recipientEmail,
      recipientName,
      subject,
      templateType: 'project_approval',
      templateData: projectData
    });
  }

  /**
   * Send notification for project status change
   */
  notifyProjectStatusChange(recipientEmail: string, recipientName: string, projectData: any) {
    const { subject, htmlContent } = this.generateEmailContent('project_status_change', {
      ...projectData,
      recipientName
    });

    return this.queueEmail({
      recipientEmail,
      recipientName,
      subject,
      templateType: 'project_status_change',
      templateData: projectData
    });
  }

  /**
   * Send notification for task assignment
   */
  notifyTaskAssignment(recipientEmail: string, recipientName: string, taskData: any) {
    const { subject, htmlContent } = this.generateEmailContent('task_assigned', {
      ...taskData,
      recipientName
    });

    return this.queueEmail({
      recipientEmail,
      recipientName,
      subject,
      templateType: 'task_assigned',
      templateData: taskData
    });
  }

  /**
   * Send notification for alert creation
   */
  notifyAlertCreation(recipientEmail: string, recipientName: string, alertData: any) {
    const { subject, htmlContent } = this.generateEmailContent('alert_created', {
      ...alertData,
      recipientName
    });

    return this.queueEmail({
      recipientEmail,
      recipientName,
      subject,
      templateType: 'alert_created',
      templateData: alertData
    });
  }

  /**
   * Send notification for milestone completion
   */
  notifyMilestoneCompletion(recipientEmail: string, recipientName: string, milestoneData: any) {
    const { subject, htmlContent } = this.generateEmailContent('milestone_completed', {
      ...milestoneData,
      recipientName
    });

    return this.queueEmail({
      recipientEmail,
      recipientName,
      subject,
      templateType: 'milestone_completed',
      templateData: milestoneData
    });
  }

  /**
   * Get notification history
   */
  getNotificationHistory(filter?: { status?: string; recipientEmail?: string }) {
    return this.queue.filter(n => {
      if (filter?.status && n.status !== filter.status) return false;
      if (filter?.recipientEmail && n.recipientEmail !== filter.recipientEmail) return false;
      return true;
    });
  }

  /**
   * Event emission (simple pub-sub pattern)
   */
  private eventListeners: Map<string, Function[]> = new Map();

  on(event: string, handler: Function) {
    if (!this.eventListeners.has(event)) {
      this.eventListeners.set(event, []);
    }
    this.eventListeners.get(event)!.push(handler);
  }

  private emitEvent(event: string, data: any) {
    const handlers = this.eventListeners.get(event);
    if (handlers) {
      handlers.forEach(handler => handler(data));
    }
  }
}

// Export singleton instance
export const emailService = new EmailNotificationService();
