-- Alumni Web Backend - Database Setup Script

-- Create database
CREATE DATABASE IF NOT EXISTS alumni_web;

USE alumni_web;

-- Campus table
CREATE TABLE IF NOT EXISTS campus (
    campus_id INT AUTO_INCREMENT PRIMARY KEY,
    campus_name VARCHAR(100) NOT NULL,
    location VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_campus_name (campus_name)
);

-- Role table
CREATE TABLE IF NOT EXISTS role (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_role_name (role_name)
);

-- User table
CREATE TABLE IF NOT EXISTS `user` (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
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
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_user_campus FOREIGN KEY (campus_id) REFERENCES campus (campus_id) ON DELETE CASCADE,
    CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES role (role_id) ON DELETE RESTRICT,
    INDEX idx_email (email),
    INDEX idx_campus_id (campus_id),
    INDEX idx_role_id (role_id)
);

-- User Profile table
CREATE TABLE IF NOT EXISTS user_profile (
    profile_id INT AUTO_INCREMENT PRIMARY KEY,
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
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_profile_user FOREIGN KEY (user_id) REFERENCES `user` (user_id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id)
);

-- Insert sample roles
INSERT IGNORE INTO
    role (role_name, description)
VALUES (
        'Admin',
        'Administrator with full access'
    ),
    (
        'User',
        'Regular user account'
    ),
    (
        'Moderator',
        'Content moderator'
    ),
    ('Staff', 'Staff member');

-- Insert sample campus
INSERT IGNORE INTO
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
    );

-- Create indexes for performance
CREATE INDEX idx_user_created_at ON `user` (created_at);

CREATE INDEX idx_user_profile_updated_at ON user_profile (updated_at);

-- Set SQL mode for compatibility
SET
    SQL_MODE = 'STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

COMMIT;

-- Display tables created
SELECT 'Setup completed!' AS status;