# 🔥 Supabase Setup Guide - Step by Step

## What is Supabase?

Supabase is a **Firebase alternative** with:

- ✅ PostgreSQL database (managed)
- ✅ Free tier (perfect for development)
- ✅ Real-time capabilities
- ✅ Built-in authentication
- ✅ REST API
- ✅ Web dashboard
- ✅ Automatic backups

---

## 📋 Step-by-Step Setup

### STEP 1: Create Supabase Account

1. Go to https://supabase.com
2. Click "Start your project"
3. Sign up with:
   - Google account, OR
   - GitHub account, OR
   - Email + password
4. Click "Create new project"

### STEP 2: Create New Project

1. **Project name**: `alumni-web`
2. **Database password**: Create a strong password (save it!)
   - Example: `Secure!Pass123@Alumni`
3. **Region**: Choose closest to you
   - USA: `us-east-1`
   - Asia: `ap-southeast-1` (if available)
4. Click "Create new project"
5. **WAIT** - Database is being created (3-5 minutes)

### STEP 3: Get Database Credentials

Once project is created:

1. Click **Settings** (bottom left) → **Database**
2. Find the **Connection String**
3. Copy the PostgreSQL connection string
   - Format: `postgresql://[user]:[password]@[host]:[port]/[database]`

**Example:**

```
postgresql://postgres:Secure!Pass123@Alumni@db.xyzabc.supabase.co:5432/postgres
```

4. Save this safely! You'll need it.

### STEP 4: Alternative - Get Individual Credentials

If you can't find connection string, go to **Settings** → **Database** → **Connection pooling**

Look for:

- **Host**: `db.xyzabc.supabase.co`
- **Port**: `5432`
- **Database**: `postgres`
- **User**: `postgres`
- **Password**: (the one you created)

---

## 🔧 Update Your Backend

### Step A: Install PostgreSQL Driver

```bash
npm install pg
```

This replaces `mysql2` for PostgreSQL support.

### Step B: Update Environment File

Edit `.env.local`:

```env
# Supabase Database Configuration
DB_TYPE=postgres
DB_HOST=db.xyzabc.supabase.co
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=Secure!Pass123@Alumni
DB_NAME=postgres

# Or use connection string directly:
DATABASE_URL=postgresql://postgres:Secure!Pass123@Alumni@db.xyzabc.supabase.co:5432/postgres

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Other Configuration
NODE_ENV=development
PORT=3000
HOST=localhost
API_PREFIX=/api
```

### Step C: Update TypeORM Configuration

The TypeORM config will auto-detect PostgreSQL!

---

## 🚀 Setup Database Tables

### Option 1: Using Supabase Web Console (EASIEST!)

1. Go to your Supabase dashboard
2. Click **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy-paste the SQL from `database-setup-postgres.sql`
5. Click **Run**
6. Done! ✅

### Option 2: Using pgAdmin (Advanced)

1. Click **SQL Editor** in Supabase
2. Create tables manually
3. Or paste the SQL script

### Option 3: Using Command Line

```bash
# Install PostgreSQL client
brew install postgresql  # Mac
choco install postgresql # Windows
apt-get install postgresql-client  # Linux

# Connect to Supabase
psql "postgresql://postgres:YOUR_PASSWORD@db.xyzabc.supabase.co:5432/postgres"

# Paste SQL commands
```

---

## 📝 SQL Setup for PostgreSQL

Use **database-setup-postgres.sql** (different syntax than MySQL!)

Key differences:

- `INT AUTO_INCREMENT` → `SERIAL PRIMARY KEY`
- `VARCHAR` → same
- `BOOLEAN` → same
- `TIMESTAMP` → same
- Foreign keys → same

---

## ✅ Verification Checklist

After setup, verify everything:

- [ ] Supabase account created
- [ ] Project created in Supabase
- [ ] Database credentials saved
- [ ] `.env.local` updated with Supabase credentials
- [ ] `pg` driver installed (`npm install pg`)
- [ ] SQL tables created
- [ ] Backend can connect to Supabase

---

## 🧪 Test Connection

Run this command:

```bash
npm run build
```

If it builds successfully → **Connection works!** ✅

Then start server:

```bash
npm run start:dev
```

---

## 🎯 Common Supabase URLs

- **Dashboard**: https://app.supabase.com
- **Project Settings**: https://app.supabase.com/project/[PROJECT_ID]/settings/general
- **Database**: https://app.supabase.com/project/[PROJECT_ID]/editor
- **SQL Editor**: https://app.supabase.com/project/[PROJECT_ID]/sql

---

## 💡 Supabase Features You Can Use

After basic setup, you can also use:

- **Auth**: Built-in user authentication (optional)
- **Realtime**: Real-time data updates
- **Storage**: File uploads (profile photos)
- **REST API**: Auto-generated API endpoints
- **Webhooks**: Trigger functions on database events

---

## 🚨 Important Notes

1. **Free Tier Limits**:
   - 500MB database size
   - 2GB bandwidth/month
   - Unlimited API calls
   - Perfect for development!

2. **Password Security**:
   - Save your database password safely
   - Don't commit `.env.local` to git
   - Use `.gitignore`

3. **Connection String**:
   - Keep it SECRET
   - Don't share in code
   - Use environment variables

4. **Backups**:
   - Supabase auto-backs up daily (free)
   - Can restore from backups

---

## 📱 Accessing Supabase Anywhere

Once setup, you can:

- ✅ Access from any device with internet
- ✅ Share database with team members
- ✅ Deploy backend anywhere
- ✅ Use with frontend (React, Vue, etc)

---

## 🆘 Troubleshooting

### "Connection refused"

- Check if password is correct
- Verify host/port in `.env.local`
- Check if Supabase project is active

### "Database not found"

- Ensure tables are created
- Check database name is `postgres`
- Verify SQL script ran successfully

### "Too many connections"

- Supabase has connection limits on free tier
- Use connection pooling:
  - In Supabase: Settings → Database → Connection pooling
  - Set pool mode: `Transaction`

---

## ✨ Next Steps

1. ✅ Create Supabase account
2. ✅ Create project
3. ✅ Get database credentials
4. ✅ Update `.env.local`
5. ✅ Install `pg` driver
6. ✅ Create tables
7. ✅ Start backend
8. ✅ Test endpoints

**You're ready to use Supabase! 🚀**
