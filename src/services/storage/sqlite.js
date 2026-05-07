/**
 * SQLite Database Initialization and Schema
 */

import * as SQLite from 'expo-sqlite';
import { DATABASE_NAME } from '../constants/appConstants';

let db = null;

/**
 * Initialize and open database connection
 */
export const initializeDatabase = async () => {
  try {
    db = await SQLite.openDatabaseAsync(DATABASE_NAME);
    await createTables();
    return db;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
};

/**
 * Get database instance
 */
export const getDatabase = () => {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase first.');
  }
  return db;
};

/**
 * Create all required tables
 */
const createTables = async () => {
  if (!db) return;

  try {
    // Resumes table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS resumes (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        summary TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        synced_at TEXT,
        is_synced INTEGER DEFAULT 0,
        deleted INTEGER DEFAULT 0
      );
    `);

    // Education table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS education (
        id TEXT PRIMARY KEY,
        resume_id TEXT NOT NULL,
        institution TEXT NOT NULL,
        degree TEXT NOT NULL,
        field TEXT,
        start_date TEXT,
        end_date TEXT,
        description TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE CASCADE
      );
    `);

    // Experience table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS experience (
        id TEXT PRIMARY KEY,
        resume_id TEXT NOT NULL,
        company TEXT NOT NULL,
        position TEXT NOT NULL,
        start_date TEXT,
        end_date TEXT,
        description TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE CASCADE
      );
    `);

    // Skills table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS skills (
        id TEXT PRIMARY KEY,
        resume_id TEXT NOT NULL,
        name TEXT NOT NULL,
        level TEXT,
        created_at TEXT NOT NULL,
        FOREIGN KEY (resume_id) REFERENCES resumes(id) ON DELETE CASCADE
      );
    `);

    // Applications table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS applications (
        id TEXT PRIMARY KEY,
        company_name TEXT NOT NULL,
        job_role TEXT NOT NULL,
        resume_id TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'Applied',
        date_applied TEXT NOT NULL,
        notes TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        synced_at TEXT,
        is_synced INTEGER DEFAULT 0,
        deleted INTEGER DEFAULT 0,
        FOREIGN KEY (resume_id) REFERENCES resumes(id)
      );
    `);

    // Application Status History table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS application_status_history (
        id TEXT PRIMARY KEY,
        application_id TEXT NOT NULL,
        old_status TEXT,
        new_status TEXT NOT NULL,
        changed_at TEXT NOT NULL,
        notes TEXT,
        FOREIGN KEY (application_id) REFERENCES applications(id) ON DELETE CASCADE
      );
    `);

    // Sync Queue table
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS sync_queue (
        id TEXT PRIMARY KEY,
        operation_type TEXT NOT NULL,
        entity_type TEXT NOT NULL,
        entity_id TEXT NOT NULL,
        data TEXT NOT NULL,
        created_at TEXT NOT NULL,
        retry_count INTEGER DEFAULT 0,
        last_retry_at TEXT,
        error_message TEXT
      );
    `);

    // Create indexes for common queries
    await createIndexes();
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

/**
 * Create database indexes for performance
 */
const createIndexes = async () => {
  if (!db) return;

  try {
    await db.execAsync(`
      CREATE INDEX IF NOT EXISTS idx_resumes_created_at ON resumes(created_at);
      CREATE INDEX IF NOT EXISTS idx_resumes_synced ON resumes(is_synced);
      CREATE INDEX IF NOT EXISTS idx_applications_resume_id ON applications(resume_id);
      CREATE INDEX IF NOT EXISTS idx_applications_status ON applications(status);
      CREATE INDEX IF NOT EXISTS idx_applications_date ON applications(date_applied);
      CREATE INDEX IF NOT EXISTS idx_applications_synced ON applications(is_synced);
      CREATE INDEX IF NOT EXISTS idx_skills_resume_id ON skills(resume_id);
      CREATE INDEX IF NOT EXISTS idx_experience_resume_id ON experience(resume_id);
      CREATE INDEX IF NOT EXISTS idx_education_resume_id ON education(resume_id);
      CREATE INDEX IF NOT EXISTS idx_sync_queue_created ON sync_queue(created_at);
    `);
  } catch (error) {
    console.error('Error creating indexes:', error);
  }
};

/**
 * Close database connection
 */
export const closeDatabase = async () => {
  if (db) {
    try {
      await db.closeAsync();
      db = null;
    } catch (error) {
      console.error('Error closing database:', error);
    }
  }
};

/**
 * Reset database (for testing)
 */
export const resetDatabase = async () => {
  if (!db) return;

  try {
    await db.execAsync(`
      DROP TABLE IF EXISTS sync_queue;
      DROP TABLE IF EXISTS application_status_history;
      DROP TABLE IF EXISTS applications;
      DROP TABLE IF EXISTS skills;
      DROP TABLE IF EXISTS experience;
      DROP TABLE IF EXISTS education;
      DROP TABLE IF EXISTS resumes;
    `);
    await createTables();
  } catch (error) {
    console.error('Error resetting database:', error);
    throw error;
  }
};
