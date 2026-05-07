/**
 * Resume Storage Service
 * Handles all resume database operations
 */

import { getDatabase } from './sqlite';
import { uuidUtils } from '../../utils/uuid';
import { dateUtils } from '../../utils/dateUtils';

export const resumeStorageService = {
  /**
   * Create a new resume
   */
  createResume: async (resumeData) => {
    const db = getDatabase();
    const id = uuidUtils.generate();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `INSERT INTO resumes (id, title, summary, created_at, updated_at, is_synced)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id, resumeData.title, resumeData.summary || '', now, now, 0]
      );

      return {
        id,
        ...resumeData,
        createdAt: now,
        updatedAt: now,
        isSynced: false,
      };
    } catch (error) {
      console.error('Error creating resume:', error);
      throw error;
    }
  },

  /**
   * Get all resumes
   */
  getAllResumes: async () => {
    const db = getDatabase();

    try {
      const resumes = await db.getAllAsync(
        `SELECT * FROM resumes 
         WHERE deleted = 0 
         ORDER BY created_at DESC`
      );

      return resumes.map((resume) => ({
        id: resume.id,
        title: resume.title,
        summary: resume.summary,
        createdAt: resume.created_at,
        updatedAt: resume.updated_at,
        syncedAt: resume.synced_at,
        isSynced: resume.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error fetching resumes:', error);
      throw error;
    }
  },

  /**
   * Get resume by ID with all details
   */
  getResumeById: async (resumeId) => {
    const db = getDatabase();

    try {
      const resume = await db.getFirstAsync(
        `SELECT * FROM resumes WHERE id = ? AND deleted = 0`,
        [resumeId]
      );

      if (!resume) return null;

      // Fetch related data
      const education = await db.getAllAsync(
        `SELECT * FROM education WHERE resume_id = ?`,
        [resumeId]
      );

      const experience = await db.getAllAsync(
        `SELECT * FROM experience WHERE resume_id = ?`,
        [resumeId]
      );

      const skills = await db.getAllAsync(
        `SELECT * FROM skills WHERE resume_id = ?`,
        [resumeId]
      );

      return {
        id: resume.id,
        title: resume.title,
        summary: resume.summary,
        createdAt: resume.created_at,
        updatedAt: resume.updated_at,
        syncedAt: resume.synced_at,
        isSynced: resume.is_synced === 1,
        education: education.map((e) => ({
          id: e.id,
          institution: e.institution,
          degree: e.degree,
          field: e.field,
          startDate: e.start_date,
          endDate: e.end_date,
          description: e.description,
        })),
        experience: experience.map((e) => ({
          id: e.id,
          company: e.company,
          position: e.position,
          startDate: e.start_date,
          endDate: e.end_date,
          description: e.description,
        })),
        skills: skills.map((s) => ({
          id: s.id,
          name: s.name,
          level: s.level,
        })),
      };
    } catch (error) {
      console.error('Error fetching resume:', error);
      throw error;
    }
  },

  /**
   * Update resume
   */
  updateResume: async (resumeId, updates) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE resumes 
         SET title = ?, summary = ?, updated_at = ?, is_synced = 0
         WHERE id = ?`,
        [updates.title, updates.summary || '', now, resumeId]
      );

      return {
        id: resumeId,
        ...updates,
        updatedAt: now,
        isSynced: false,
      };
    } catch (error) {
      console.error('Error updating resume:', error);
      throw error;
    }
  },

  /**
   * Delete resume (soft delete)
   */
  deleteResume: async (resumeId) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE resumes SET deleted = 1, updated_at = ? WHERE id = ?`,
        [now, resumeId]
      );
    } catch (error) {
      console.error('Error deleting resume:', error);
      throw error;
    }
  },

  /**
   * Add education entry
   */
  addEducation: async (resumeId, educationData) => {
    const db = getDatabase();
    const id = uuidUtils.generate();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `INSERT INTO education 
         (id, resume_id, institution, degree, field, start_date, end_date, description, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          resumeId,
          educationData.institution,
          educationData.degree,
          educationData.field || '',
          educationData.startDate,
          educationData.endDate || null,
          educationData.description || '',
          now,
          now,
        ]
      );

      // Mark resume as unsynced
      await db.runAsync(
        `UPDATE resumes SET is_synced = 0 WHERE id = ?`,
        [resumeId]
      );

      return {
        id,
        ...educationData,
      };
    } catch (error) {
      console.error('Error adding education:', error);
      throw error;
    }
  },

  /**
   * Update education entry
   */
  updateEducation: async (educationId, educationData) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE education 
         SET institution = ?, degree = ?, field = ?, start_date = ?, 
             end_date = ?, description = ?, updated_at = ?
         WHERE id = ?`,
        [
          educationData.institution,
          educationData.degree,
          educationData.field || '',
          educationData.startDate,
          educationData.endDate || null,
          educationData.description || '',
          now,
          educationId,
        ]
      );
    } catch (error) {
      console.error('Error updating education:', error);
      throw error;
    }
  },

  /**
   * Delete education entry
   */
  deleteEducation: async (educationId) => {
    const db = getDatabase();

    try {
      await db.runAsync(
        `DELETE FROM education WHERE id = ?`,
        [educationId]
      );
    } catch (error) {
      console.error('Error deleting education:', error);
      throw error;
    }
  },

  /**
   * Add experience entry
   */
  addExperience: async (resumeId, experienceData) => {
    const db = getDatabase();
    const id = uuidUtils.generate();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `INSERT INTO experience 
         (id, resume_id, company, position, start_date, end_date, description, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          resumeId,
          experienceData.company,
          experienceData.position,
          experienceData.startDate,
          experienceData.endDate || null,
          experienceData.description || '',
          now,
          now,
        ]
      );

      // Mark resume as unsynced
      await db.runAsync(
        `UPDATE resumes SET is_synced = 0 WHERE id = ?`,
        [resumeId]
      );

      return {
        id,
        ...experienceData,
      };
    } catch (error) {
      console.error('Error adding experience:', error);
      throw error;
    }
  },

  /**
   * Update experience entry
   */
  updateExperience: async (experienceId, experienceData) => {
    const db = getDatabase();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `UPDATE experience 
         SET company = ?, position = ?, start_date = ?, 
             end_date = ?, description = ?, updated_at = ?
         WHERE id = ?`,
        [
          experienceData.company,
          experienceData.position,
          experienceData.startDate,
          experienceData.endDate || null,
          experienceData.description || '',
          now,
          experienceId,
        ]
      );
    } catch (error) {
      console.error('Error updating experience:', error);
      throw error;
    }
  },

  /**
   * Delete experience entry
   */
  deleteExperience: async (experienceId) => {
    const db = getDatabase();

    try {
      await db.runAsync(
        `DELETE FROM experience WHERE id = ?`,
        [experienceId]
      );
    } catch (error) {
      console.error('Error deleting experience:', error);
      throw error;
    }
  },

  /**
   * Add skill
   */
  addSkill: async (resumeId, skillData) => {
    const db = getDatabase();
    const id = uuidUtils.generate();
    const now = dateUtils.toISOString(new Date());

    try {
      await db.runAsync(
        `INSERT INTO skills 
         (id, resume_id, name, level, created_at)
         VALUES (?, ?, ?, ?, ?)`,
        [
          id,
          resumeId,
          skillData.name,
          skillData.level || 'Intermediate',
          now,
        ]
      );

      // Mark resume as unsynced
      await db.runAsync(
        `UPDATE resumes SET is_synced = 0 WHERE id = ?`,
        [resumeId]
      );

      return {
        id,
        ...skillData,
      };
    } catch (error) {
      console.error('Error adding skill:', error);
      throw error;
    }
  },

  /**
   * Delete skill
   */
  deleteSkill: async (skillId) => {
    const db = getDatabase();

    try {
      await db.runAsync(
        `DELETE FROM skills WHERE id = ?`,
        [skillId]
      );
    } catch (error) {
      console.error('Error deleting skill:', error);
      throw error;
    }
  },

  /**
   * Search resumes
   */
  searchResumes: async (query) => {
    const db = getDatabase();

    try {
      const resumes = await db.getAllAsync(
        `SELECT * FROM resumes 
         WHERE deleted = 0 AND title LIKE ? 
         ORDER BY created_at DESC`,
        [`%${query}%`]
      );

      return resumes.map((resume) => ({
        id: resume.id,
        title: resume.title,
        summary: resume.summary,
        createdAt: resume.created_at,
        updatedAt: resume.updated_at,
        syncedAt: resume.synced_at,
        isSynced: resume.is_synced === 1,
      }));
    } catch (error) {
      console.error('Error searching resumes:', error);
      throw error;
    }
  },
};

export default resumeStorageService;
