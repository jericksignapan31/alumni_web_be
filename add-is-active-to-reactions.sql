-- Add is_active column to post_reaction table (if it doesn't exist)
-- Default to false, but will be set to true when reaction is created via API
ALTER TABLE post_reaction
ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT false;

-- Update index for is_active filtering if needed
CREATE INDEX IF NOT EXISTS idx_post_reaction_active ON post_reaction (is_active);
