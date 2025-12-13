# New API Endpoints Added

## Summary

Added 4 new entities with complete CRUD APIs:

1. **Post** - Campus posts/feed
2. **Alumni Records** - Alumni educational history
3. **Document Records** - User documents (transcripts, certifications)
4. **Employment Tracking** - Career tracking for alumni

---

## Step-by-Step Setup

### 1. Create Tables in Supabase

1. Go to **SQL Editor** in Supabase
2. Click **New Query**
3. Copy-paste the entire content of `database-migrations.sql`
4. Click **Run**

### 2. Rebuild Backend

```bash
npm run build && npm run start:dev
```

### 3. Test Endpoints in Swagger

Go to: **http://localhost:3000/api/docs**

---

## New API Endpoints

### **Post** (Posts/Feed)

- `POST /api/post` - Create post
- `GET /api/post` - Get all posts
- `GET /api/post/:id` - Get post by ID
- `PUT /api/post/:id` - Update post (requires JWT)
- `DELETE /api/post/:id` - Delete post (requires JWT)

**Example POST body:**

```json
{
  "campus_id": 1,
  "author_id": 1,
  "title": "Welcome to Alumni Network",
  "content": "This is our new alumni platform...",
  "upload_optional": "/uploads/image.jpg"
}
```

---

### **Alumni Records** (Educational History)

- `POST /api/alumni-record` - Create alumni record
- `GET /api/alumni-record` - Get all records
- `GET /api/alumni-record/:id` - Get record by ID
- `PUT /api/alumni-record/:id` - Update (requires JWT)
- `DELETE /api/alumni-record/:id` - Delete (requires JWT)

**Example POST body:**

```json
{
  "user_id": 1,
  "student_id_number": "2020-001234",
  "course": "Bachelor of Science",
  "major": "Computer Science",
  "department": "Engineering",
  "year_started": 2018,
  "year_graduated": 2022,
  "gwa": 3.85,
  "academic_status": "Graduated",
  "awards": "Dean's Lister"
}
```

---

### **Document Records** (Files/Transcripts)

- `POST /api/document-record` - Upload document record
- `GET /api/document-record` - Get all documents
- `GET /api/document-record/:id` - Get document by ID
- `PUT /api/document-record/:id` - Update (requires JWT)
- `DELETE /api/document-record/:id` - Delete (requires JWT)

**Example POST body:**

```json
{
  "user_id": 1,
  "document_type": "Transcript",
  "file_path": "/uploads/transcript.pdf",
  "notes": "Official academic transcript"
}
```

---

### **Employment Tracking** (Career History)

- `POST /api/employment-tracking` - Create employment record
- `GET /api/employment-tracking` - Get all records
- `GET /api/employment-tracking/:id` - Get by ID
- `PUT /api/employment-tracking/:id` - Update (requires JWT)
- `DELETE /api/employment-tracking/:id` - Delete (requires JWT)

**Example POST body:**

```json
{
  "user_id": 1,
  "employment_status": "Employed",
  "company_name": "Tech Corp",
  "position": "Senior Developer",
  "industry": "Information Technology",
  "start_date": "2022-01-15",
  "end_date": null
}
```

---

## Authentication

### For Protected Endpoints (PUT/DELETE):

1. First, login via `POST /api/auth/login`
2. Copy the `access_token` from response
3. In Swagger, click **"Authorize"** button (top right)
4. Paste: `Bearer <your_token>`
5. Click "Authorize"
6. Now you can use PUT/DELETE endpoints

---

## File Structure

```
src/
├── entities/
│   ├── post.entity.ts
│   ├── alumni-record.entity.ts
│   ├── document-record.entity.ts
│   └── employment-tracking.entity.ts
├── dtos/
│   ├── post.dto.ts
│   ├── alumni-record.dto.ts
│   ├── document-record.dto.ts
│   └── employment-tracking.dto.ts
├── post/
│   ├── post.service.ts
│   ├── post.controller.ts
│   └── post.module.ts
├── alumni-record/
│   ├── alumni-record.service.ts
│   ├── alumni-record.controller.ts
│   └── alumni-record.module.ts
├── document-record/
│   ├── document-record.service.ts
│   ├── document-record.controller.ts
│   └── document-record.module.ts
├── employment-tracking/
│   ├── employment-tracking.service.ts
│   ├── employment-tracking.controller.ts
│   └── employment-tracking.module.ts
└── app.module.ts (updated with new modules)
```

---

## Testing Sequence

1. ✅ Build and start backend
2. ✅ Go to Swagger: http://localhost:3000/api/docs
3. ✅ Create Campus (if not exists)
4. ✅ Create Roles (if not exists)
5. ✅ Register/Login User
6. ✅ Create Post
7. ✅ Create Alumni Record
8. ✅ Create Document Record
9. ✅ Create Employment Tracking

---

## Key Features

✅ Full CRUD for all entities
✅ Swagger documentation with examples
✅ JWT authentication on write operations
✅ TypeORM with PostgreSQL/Supabase
✅ Input validation with class-validator
✅ Proper error handling (404 for missing records)
✅ Relationships with foreign keys
✅ Timestamps (created_at, updated_at)
✅ HTTP status codes (201 for POST, 200 for GET/PUT, 404 for not found)

Enjoy your new APIs! 🚀
