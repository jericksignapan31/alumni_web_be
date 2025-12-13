# Post Enhancements - Setup Guide

## What Was Added

Your Post feature now has Twitter/X-like functionality:

- ❤️ **Heart Reactions** - Users can heart a post (one per user)
- 💬 **Comments** - Users can comment on posts
- ⏰ **Time Display** - Shows how many hours ago post was created
- 🔢 **Counters** - Tracks heart and comment counts

## Backend Implementation

### New Entities Created:

1. **PostReaction** - Stores heart reactions (user + post relationship)
2. **PostComment** - Stores comments on posts

### Updated:

1. **Post Entity** - Added `heart_count` and `comment_count` fields
2. **Post Service** - New methods for reactions and comments
3. **Post Controller** - New endpoints for interactions
4. **Post Module** - Added repositories for new entities

## Database Setup (Supabase)

### Step 1: Run SQL Migration

1. Go to https://app.supabase.com → Alumni-web project
2. Click **SQL Editor** → **New Query**
3. Copy-paste the entire content from `post-enhancements.sql`
4. Click **Run**

This will:

- Add `heart_count` and `comment_count` to existing posts
- Create `post_reaction` table
- Create `post_comment` table
- Create indexes for performance

### Step 2: Verify in Supabase

After running SQL, check:

1. **Tables** section should show: `post_reaction`, `post_comment`
2. **post** table should have new columns: `heart_count`, `comment_count`, `updated_at`

## Frontend API Endpoints

### Post Operations

```
GET    /api/post              - Get all posts (ordered by newest)
GET    /api/post/:id          - Get single post with reactions/comments
POST   /api/post              - Create new post
PUT    /api/post/:id          - Update post
DELETE /api/post/:id          - Delete post (requires JWT)
```

### Heart Reactions

```
POST   /api/post/:id/react    - Heart a post (requires JWT)
DELETE /api/post/:id/react    - Remove heart (requires JWT)
GET    /api/post/:id/reactions - Get all reactions for post
```

### Comments

```
GET    /api/post/:id/comments      - Get all comments for post
POST   /api/post/:id/comments      - Add comment (requires JWT)
PUT    /api/post/comments/:commentId - Update comment (requires JWT)
DELETE /api/post/comments/:commentId - Delete comment (requires JWT)
```

## Request/Response Examples

### Heart a Post

**Request:**

```
POST /api/post/1/react
Authorization: Bearer <token>

{
  "reaction_type": "heart"
}
```

**Response:**

```json
{
  "message": "Reaction added successfully",
  "post": {
    "post_id": 1,
    "title": "Great news!",
    "content": "...",
    "author_id": 1,
    "campus_id": 1,
    "heart_count": 5,     // Updated!
    "comment_count": 2,
    "created_at": "2025-12-13T10:00:00Z",
    "updated_at": "2025-12-13T11:30:00Z",
    "author": {...},
    "campus": {...},
    "reactions": [...]
  }
}
```

### Comment on Post

**Request:**

```
POST /api/post/1/comments
Authorization: Bearer <token>

{
  "content": "Great post! Thanks for sharing."
}
```

**Response:**

```json
{
  "message": "Comment added successfully",
  "post": {
    "post_id": 1,
    "title": "Great news!",
    "content": "...",
    "author_id": 1,
    "campus_id": 1,
    "heart_count": 5,
    "comment_count": 3,    // Updated!
    "created_at": "2025-12-13T10:00:00Z",
    "updated_at": "2025-12-13T11:30:00Z",
    "author": {...},
    "campus": {...},
    "reactions": [...],
    "comments": [...]
  }
}
```

### Get Post with Reactions & Comments

**Request:**

```
GET /api/post/1
```

**Response:**

```json
{
  "post_id": 1,
  "title": "Great news!",
  "content": "Alumni reunion is coming up!",
  "author_id": 1,
  "campus_id": 1,
  "heart_count": 5,
  "comment_count": 3,
  "created_at": "2025-12-13T10:00:00Z",
  "updated_at": "2025-12-13T11:30:00Z",
  "author": {
    "user_id": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com"
  },
  "campus": {
    "campus_id": 1,
    "campus_name": "Main Campus",
    "location": "City"
  },
  "reactions": [
    {
      "reaction_id": 1,
      "post_id": 1,
      "user_id": 2,
      "reaction_type": "heart",
      "created_at": "2025-12-13T10:15:00Z",
      "user": {
        "user_id": 2,
        "first_name": "Jane",
        "last_name": "Smith"
      }
    }
    // ... more reactions
  ],
  "comments": [
    {
      "comment_id": 1,
      "post_id": 1,
      "author_id": 2,
      "content": "Count me in!",
      "created_at": "2025-12-13T10:20:00Z",
      "updated_at": "2025-12-13T10:20:00Z",
      "author": {
        "user_id": 2,
        "first_name": "Jane",
        "last_name": "Smith"
      }
    }
    // ... more comments
  ]
}
```

## Frontend Implementation Tips

### Calculate "X hours ago"

```javascript
function getTimeDifference(createdAt) {
  const now = new Date();
  const postTime = new Date(createdAt);
  const diffMs = now - postTime;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours === 0) return 'just now';
  if (diffHours === 1) return '1 hour ago';
  if (diffHours < 24) return `${diffHours} hours ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return '1 day ago';
  return `${diffDays} days ago`;
}
```

### Check if User Already Reacted

```javascript
// Get all reactions and check if current user is in the list
const hasUserReacted = post.reactions.some((r) => r.user_id === currentUserId);
```

### Display Comments Count

```javascript
// Show comment count
const commentCount = post.comment_count;
```

## Testing in Swagger

1. Start server: `npm run start:dev`
2. Open http://localhost:3000/api/docs
3. Authorize with Bearer token
4. Test endpoints:
   - Create a post
   - Get the post (should show heart_count: 0, comment_count: 0)
   - Heart the post (should increase heart_count)
   - Add comment (should increase comment_count)
   - Get post again to see updated counts

---

**Done!** Your social feed is now ready for the frontend team to integrate! 🚀
