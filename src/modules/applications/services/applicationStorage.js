/**
 * Application Storage Service
 * Handles all application database operations
 */

import { getDatabase } from './sqlite';
import { uuidUtils } from '../../utils/uuid';
import { dateUtils } from '../../utils/dateUtils';

export const applicationStorageService = {
  /**
   * Create a new application
   */
  createApplication: async (applicationData) => {
    const db = getDatabase();
    const id = uuidUtils.generate();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `INSERT INTO applications 
         (id, company_name, job_role, resume_id, status, date_applied, notes, created_at, updated_at, is_synced)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          applicationData.companyName,
          applicationData.jobRole,
          applicationData.resumeId,
          applicationData.status || 'Applied',
          applicationData.dateApplied,
          applicationData.notes || '',
          now,
          now,
          0,
        ]
      );

      // Add status history entry
      await db.runAsync(
        `INSERT INTO application_status_history 
         (id, application_id, old_status, new_status, changed_at)
         VALUES (?, ?, ?, ?, ?)`,
        [uuidUtils.generate(), id, null, 'Applied', now]
      );

      return {
        id,
        ...applicationData,
        status: applicationData.status || 'Applied',
        createdAt: now,
        updatedAt: now,
        isSynced: false,
      };
    } catch (error) {
      console.error('Error creating application:', error);
      throw error;
    }
  },

  /**
   * Get all applications
   */
  getAllApplications: async () => {
    const db = getDatabase();

    try {
      const applications = await db.getAllAsync(
        `SELECT * FROM applications 
         WHERE deleted = 0 
         ORDER BY date_applied DESC`
      );

      return applications.map((app) => ({
        id: app.id,
        companyName: app.company_name,
        jobRole: app.job_role,
        resumeId: app.resume_id,
        status: app.status,
        dateApplied: app.date_applied,
        notes: app.notes,
        createdAt: app.created_at,
        updatedAt: app.updated_at,
        syncedAt: app.synced_at,
        isSynced: app.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error fetching applications:', error);
      throw error;
    }
  },

  /**
   * Get application by ID
   */
  getApplicationById: async (applicationId) => {
    const db = getDatabase();

    try {
      const application = await db.getFirstAsync(
        `SELECT * FROM applications WHERE id = ? AND deleted = 0`,
        [applicationId]
      );

      if (!application) return null;

      const statusHistory = await db.getAllAsync(
        `SELECT * FROM application_status_history 
         WHERE application_id = ? 
         ORDER BY changed_at DESC`,
        [applicationId]
      );

      return {
        id: application.id,
        companyName: application.company_name,
        jobRole: application.job_role,
        resumeId: application.resume_id,
        status: application.status,
        dateApplied: application.date_applied,
        notes: application.notes,
        createdAt: application.created_at,
        updatedAt: application.updated_at,
        syncedAt: application.synced_at,
        isSynced: application.is_synced === 1,
        statusHistory: statusHistory.map((h) => ({
          id: h.id,
          oldStatus: h.old_status,
          newStatus: h.new_status,
          changedAt: h.changed_at,
          notes: h.notes,
        })),
      };
    } catch (error) {
      console.error('Error fetching application:', error);
      throw error;
    }
  },

  /**
   * Update application
   */
  updateApplication: async (applicationId, updates) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE applications 
         SET company_name = ?, job_role = ?, resume_id = ?, 
             notes = ?, updated_at = ?, is_synced = 0
         WHERE id = ?`,
        [
          updates.companyName,
          updates.jobRole,
          updates.resumeId,
          updates.notes || '',
          now,
          applicationId,
        ]
      );

      return {
        id: applicationId,
        ...updates,
        updatedAt: now,
        isSynced: false,
      };
    } catch (error) {
      console.error('Error updating application:', error);
      throw error;
    }
  },

  /**
   * Update application status
   */
  updateApplicationStatus: async (applicationId, newStatus, notes = null) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      // Get current status
      const current = await db.getFirstAsync(
        `SELECT status FROM applications WHERE id = ?`,
        [applicationId]
      );

      if (!current) {
        throw new Error('Application not found');
      }

      const oldStatus = current.status;

      // Update application
      await db.runAsync(
        `UPDATE applications 
         SET status = ?, updated_at = ?, is_synced = 0
         WHERE id = ?`,
        [newStatus, now, applicationId]
      );

      // Add status history
      await db.runAsync(
        `INSERT INTO application_status_history 
         (id, application_id, old_status, new_status, changed_at, notes)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [uuidUtils.generate(), applicationId, oldStatus, newStatus, now, notes]
      );

      return {
        id: applicationId,
        status: newStatus,
        updatedAt: now,
        isSynced: false,
      };
    } catch (error) {
      console.error('Error updating application status:', error);
      throw error;
    }
  },

  /**
   * Delete application (soft delete)
   */
  deleteApplication: async (applicationId) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE applications SET deleted = 1, updated_at = ? WHERE id = ?`,
        [now, applicationId]
      );
    } catch (error) {
      console.error('Error deleting application:', error);
      throw error;
    }
  },

  /**
   * Get applications by resume
   */
  getApplicationsByResume: async (resumeId) => {
    const db = getDatabase();

    try {
      const applications = await db.getAllAsync(
        `SELECT * FROM applications 
         WHERE resume_id = ? AND deleted = 0 
         ORDER BY date_applied DESC`,
        [resumeId]
      );

      return applications.map((app) => ({
        id: app.id,
        companyName: app.company_name,
        jobRole: app.job_role,
        resumeId: app.resume_id,
        status: app.status,
        dateApplied: app.date_applied,
        notes: app.notes,
        createdAt: app.created_at,
        updatedAt: app.updated_at,
        syncedAt: app.synced_at,
        isSynced: app.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error fetching applications by resume:', error);
      throw error;
    }
  },

  /**
   * Get applications by status
   */
  getApplicationsByStatus: async (status) => {
    const db = getDatabase();

    try {
      const applications = await db.getAllAsync(
        `SELECT * FROM applications 
         WHERE status = ? AND deleted = 0 
         ORDER BY date_applied DESC`,
        [status]
      );

      return applications.map((app) => ({
        id: app.id,
        companyName: app.company_name,
        jobRole: app.job_role,
        resumeId: app.resume_id,
        status: app.status,
        dateApplied: app.date_applied,
        notes: app.notes,
        createdAt: app.created_at,
        updatedAt: app.updated_at,
        syncedAt: app.synced_at,
        isSynced: app.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error fetching applications by status:', error);
      throw error;
    }
  },

  /**
   * Get dashboard statistics
   */
  getDashboardStats: async () => {
    const db = getDatabase();

    try {
      // Total applications
      const totalResult = await db.getFirstAsync(
        `SELECT COUNT(*) as count FROM applications WHERE deleted = 0`
      );
      const total = totalResult?.count || 0;

      // Status distribution
      const statusDistribution = await db.getAllAsync(
        `SELECT status, COUNT(*) as count 
         FROM applications 
         WHERE deleted = 0 
         GROUP BY status`
      );

      // Recent applications (last 5)
      const recent = await db.getAllAsync(
        `SELECT id, company_name, job_role, status, date_applied 
         FROM applications 
         WHERE deleted = 0 
         ORDER BY date_applied DESC 
         LIMIT 5`
      );

      return {
        total,
        statusDistribution: statusDistribution.reduce((acc, item) => {
          acc[item.status] = item.count;
          return acc;
        }, {}),
        recent: recent.map((app) => ({
          id: app.id,
          companyName: app.company_name,
          jobRole: app.job_role,
          status: app.status,
          dateApplied: app.date_applied,
        })),
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },

  /**
   * Search applications
   */
  searchApplications: async (query) => {
    const db = getDatabase();

    try {
      const applications = await db.getAllAsync(
        `SELECT * FROM applications 
         WHERE deleted = 0 AND (company_name LIKE ? OR job_role LIKE ?) 
         ORDER BY date_applied DESC`,
        [`%${query}%`, `%${query}%`]
      );

      return applications.map((app) => ({
        id: app.id,
        companyName: app.company_name,
        jobRole: app.job_role,
        resumeId: app.resume_id,
        status: app.status,
        dateApplied: app.date_applied,
        notes: app.notes,
        createdAt: app.created_at,
        updatedAt: app.updated_at,
        syncedAt: app.synced_at,
        isSynced: app.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error searching applications:', error);
      throw error;
    }
  },

  /**
   * Filter applications
   */
  filterApplications: async (filters) => {
    const db = getDatabase();
    const { status, dateFrom, dateTo, resumeId } = filters;

    try {
      let query = `SELECT * FROM applications WHERE deleted = 0`;
      const params = [];

      if (status) {
        query += ` AND status = ?`;
        params.push(status);
      }

      if (dateFrom) {
        query += ` AND date_applied >= ?`;
        params.push(dateFrom);
      }

      if (dateTo) {
        query += ` AND date_applied <= ?`;
        params.push(dateTo);
      }

      if (resumeId) {
        query += ` AND resume_id = ?`;
        params.push(resumeId);
      }

      query += ` ORDER BY date_applied DESC`;

      const applications = await db.getAllAsync(query, params);

      return applications.map((app) => ({
        id: app.id,
        companyName: app.company_name,
        jobRole: app.job_role,
        resumeId: app.resume_id,
        status: app.status,
        dateApplied: app.date_applied,
        notes: app.notes,
        createdAt: app.created_at,
        updatedAt: app.updated_at,
        syncedAt: app.synced_at,
        isSynced: app.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error filtering applications:', error);
      throw error;
    }
  },
};

export default applicationStorageService;
