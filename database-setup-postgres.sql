-- Alumni Web Backend - PostgreSQL Database Setup Script (for Supabase)
-- Run this in Supabase SQL Editor

-- Drop existing tables if they exist (optional, for cleanup)
-- DROP TABLE IF EXISTS user_profile CASCADE;
-- DROP TABLE IF EXISTS "user" CASCADE;
-- DROP TABLE IF EXISTS role CASCADE;
-- DROP TABLE IF EXISTS campus CASCADE;

-- Campus table
CREATE TABLE IF NOT EXISTS campus (
    campus_id SERIAL PRIMARY KEY,
    campus_name VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Role table
CREATE TABLE IF NOT EXISTS role (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User table
CREATE TABLE IF NOT EXISTS "user" (
    user_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    middle_name VARCHAR(100),
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    campus_id INT NOT NULL,
    role_id INT NOT NULL,
    position VARCHAR(150),
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_campus FOREIGN KEY (campus_id) REFERENCES campus (campus_id) ON DELETE CASCADE,
    CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES role (role_id) ON DELETE RESTRICT
);

-- User Profile table
CREATE TABLE IF NOT EXISTS user_profile (
    profile_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    birthday DATE,
    profile VARCHAR(255),
    gender VARCHAR(50),
    address VARCHAR(255),
    phone_number VARCHAR(50),
    employment_status VARCHAR(100),
    company_name VARCHAR(255),
    position VARCHAR(255),
    bio TEXT,
    photo_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_profile_user FOREIGN KEY (user_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_user_email ON "user" (email);

CREATE INDEX IF NOT EXISTS idx_user_campus_id ON "user" (campus_id);

CREATE INDEX IF NOT EXISTS idx_user_role_id ON "user" (role_id);

CREATE INDEX IF NOT EXISTS idx_user_created_at ON "user" (created_at);

CREATE INDEX IF NOT EXISTS idx_campus_name ON campus (campus_name);

CREATE INDEX IF NOT EXISTS idx_role_name ON role (role_name);

CREATE INDEX IF NOT EXISTS idx_user_profile_user_id ON user_profile (user_id);

CREATE INDEX IF NOT EXISTS idx_user_profile_updated_at ON user_profile (updated_at);

-- Insert sample roles
INSERT INTO
    role (role_name, description)
VALUES (
        'superAdmin',
        'Administrator with full access'
    ),
    (
        'alumniOfficer',
        'Alumni officer account'
    ),
    ('alumni', 'Content moderator') ON CONFLICT (role_name) DO NOTHING;

-- Insert sample campus
INSERT INTO
    campus (campus_name, location)
VALUES (
        'Main Campus',
        '123 University Avenue, City, State'
    ),
    (
        'North Campus',
        '456 North Street, City, State'
    ),
    (
        'South Campus',
        '789 South Street, City, State'
    ) ON CONFLICT DO NOTHING;

-- Grant permissions (if needed)
-- GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
-- GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;

-- Confirmation
SELECT 'Setup completed!' AS status;