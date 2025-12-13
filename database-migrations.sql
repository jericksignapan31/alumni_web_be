-- Alumni Web Backend - PostgreSQL Migrations for new tables
-- Run this in Supabase SQL Editor

-- Create post table
CREATE TABLE IF NOT EXISTS post (
    post_id SERIAL PRIMARY KEY,
    campus_id INT NOT NULL,
    author_id INT NOT NULL,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    upload_optional VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_post_campus FOREIGN KEY (campus_id) REFERENCES campus (campus_id) ON DELETE CASCADE,
    CONSTRAINT fk_post_author FOREIGN KEY (author_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create alumni_records table
CREATE TABLE IF NOT EXISTS alumni_records (
    record_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    student_id_number VARCHAR(100) NOT NULL,
    course VARCHAR(255),
    major VARCHAR(255),
    department VARCHAR(255),
    year_started SMALLINT,
    year_graduated SMALLINT,
    gwa NUMERIC(4, 2),
    academic_status VARCHAR(100),
    awards TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_alumni_user FOREIGN KEY (user_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create document_record table
CREATE TABLE IF NOT EXISTS document_record (
    document_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    document_type VARCHAR(100) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    notes TEXT,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_document_user FOREIGN KEY (user_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create employment_tracking table
CREATE TABLE IF NOT EXISTS employment_tracking (
    employment_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    employment_status VARCHAR(100),
    company_name VARCHAR(255),
    position VARCHAR(255),
    industry VARCHAR(255),
    start_date DATE,
    end_date DATE,
    CONSTRAINT fk_employment_user FOREIGN KEY (user_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_post_campus_id ON post (campus_id);

CREATE INDEX IF NOT EXISTS idx_post_author_id ON post (author_id);

CREATE INDEX IF NOT EXISTS idx_post_created_at ON post (created_at);

CREATE INDEX IF NOT EXISTS idx_alumni_user_id ON alumni_records (user_id);

CREATE INDEX IF NOT EXISTS idx_document_user_id ON document_record (user_id);

CREATE INDEX IF NOT EXISTS idx_employment_user_id ON employment_tracking (user_id);

-- Confirmation
SELECT 'New tables created successfully!' AS status;