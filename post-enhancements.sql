-- Post Table Enhancements (ALTER existing table)
ALTER TABLE post
ADD COLUMN heart_count INT DEFAULT 0,
ADD COLUMN comment_count INT DEFAULT 0,
ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;

-- Create PostReaction Table (for heart reactions)
CREATE TABLE IF NOT EXISTS post_reaction (
    reaction_id SERIAL PRIMARY KEY,
    post_id INT NOT NULL,
    user_id INT NOT NULL,
    reaction_type VARCHAR(50) DEFAULT 'heart',
    is_active BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES post (post_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES "user" (user_id) ON DELETE CASCADE,
    UNIQUE (post_id, user_id)
);

-- Create PostComment Table (for comments on posts)
CREATE TABLE IF NOT EXISTS post_comment (
    comment_id SERIAL PRIMARY KEY,
    post_id INT NOT NULL,
    author_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES post (post_id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES "user" (user_id) ON DELETE CASCADE
);

-- Create indexes for better query performance
CREATE INDEX idx_post_reaction_post ON post_reaction (post_id);

CREATE INDEX idx_post_reaction_user ON post_reaction (user_id);

CREATE INDEX idx_post_comment_post ON post_comment (post_id);

CREATE INDEX idx_post_comment_author ON post_comment (author_id);

CREATE INDEX idx_post_created_at ON post (created_at DESC);