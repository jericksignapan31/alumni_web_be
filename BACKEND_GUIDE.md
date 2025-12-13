# 🎓 Alumni Web Backend - Complete Guide

## ✨ What's Included

This is a **production-ready NestJS backend** with:

✅ **Secure Authentication**

- JWT-based authentication (24h expiration)
- Bcryptjs password hashing
- User registration with validation
- Login with email/password

✅ **Complete CRUD System**

- Campus Management
- Role Management
- User Management with Profiles
- User Profile Information

✅ **Security Features**

- Password validation (8+ chars, uppercase, lowercase, number, special char)
- JWT guards on protected endpoints
- Request validation using class-validator
- CORS enabled
- Proper error handling

✅ **API Documentation**

- Swagger UI auto-generated docs
- Detailed endpoint descriptions
- Try-it-out functionality in browser

---

## 📦 Installation

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Setup Database

#### Option A: Using MySQL Client

1. Open MySQL client
2. Run the setup script:

```bash
mysql -u root -p < database-setup.sql
```

#### Option B: Manual Setup

1. Create database:

```sql
CREATE DATABASE alumni_web;
```

2. Copy and run the SQL from `database-setup.sql`

### Step 3: Configure Environment

Edit `.env.local`:

```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=alumni_web
JWT_SECRET=your-super-secret-key
```

### Step 4: Start Server

```bash
npm run start:dev
```

Server runs on: `http://localhost:3000`
Swagger Docs: `http://localhost:3000/api/docs`

---

## 🔑 Quick Start - API Usage

### 1. Register User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "password": "SecurePass123!",
    "campus_id": 1,
    "role_id": 2
  }'
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

Copy the `token` from response!

### 3. Use Protected Endpoints

```bash
curl -X GET http://localhost:3000/api/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📚 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint    | Protected | Description                |
| ------ | ----------- | --------- | -------------------------- |
| POST   | `/register` | ❌        | Register new user          |
| POST   | `/login`    | ❌        | Login user                 |
| GET    | `/profile`  | ✅        | Get logged-in user profile |

### Campus (`/api/campus`)

| Method | Endpoint | Protected | Description      |
| ------ | -------- | --------- | ---------------- |
| POST   | `/`      | ✅        | Create campus    |
| GET    | `/`      | ❌        | Get all campuses |
| GET    | `/:id`   | ❌        | Get campus by ID |
| PUT    | `/:id`   | ✅        | Update campus    |
| DELETE | `/:id`   | ✅        | Delete campus    |

### Role (`/api/role`)

| Method | Endpoint | Protected | Description    |
| ------ | -------- | --------- | -------------- |
| POST   | `/`      | ✅        | Create role    |
| GET    | `/`      | ❌        | Get all roles  |
| GET    | `/:id`   | ❌        | Get role by ID |
| PUT    | `/:id`   | ✅        | Update role    |
| DELETE | `/:id`   | ✅        | Delete role    |

### User (`/api/user`)

| Method | Endpoint       | Protected | Description         |
| ------ | -------------- | --------- | ------------------- |
| GET    | `/`            | ✅        | Get all users       |
| GET    | `/:id`         | ✅        | Get user by ID      |
| GET    | `/profile/:id` | ✅        | Get user profile    |
| PUT    | `/:id`         | ✅        | Update user         |
| PUT    | `/profile/:id` | ✅        | Update user profile |
| DELETE | `/:id`         | ✅        | Delete user         |

---

## 🧪 Testing in Swagger

1. **Open Swagger UI**: `http://localhost:3000/api/docs`

2. **Register User**:
   - Click `POST /auth/register`
   - Click "Try it out"
   - Enter user data
   - Click "Execute"
   - Copy the `token`

3. **Authorize**:
   - Click "Authorize" button (top right)
   - Paste: `Bearer {your_token}`
   - Click "Authorize"

4. **Test Protected Endpoints**:
   - Try `/user` GET endpoint
   - Try `/campus` POST to create new campus
   - All protected routes now work!

---

## 📋 Database Schema

```
campus (1) ←—— (∞) user —— (1) role
                     ↓
              user_profile (1-1)
```

### Tables:

- **campus**: Campus/location info
- **role**: User roles (Admin, User, Moderator, etc.)
- **user**: User accounts with authentication
- **user_profile**: Extended user information

---

## 🔒 Security Best Practices

✅ **Implemented:**

- Password hashing with bcryptjs (10 salt rounds)
- JWT token-based authentication
- Input validation on all DTOs
- CORS protection
- Proper error messages

⚠️ **TODO for Production:**

- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Add email verification
- [ ] Add password reset
- [ ] Add refresh tokens
- [ ] Add audit logging
- [ ] Add 2FA (Two-Factor Auth)
- [ ] Change JWT_SECRET
- [ ] Database backups
- [ ] Monitor failed logins

---

## 📁 Project Structure

```
src/
├── auth/                    # Authentication logic
│   ├── auth.service.ts     # Register, login, validate
│   ├── auth.controller.ts  # Auth endpoints
│   ├── auth.module.ts      # Auth module
│   ├── guards/
│   │   └── jwt-auth.guard.ts
│   └── strategies/
│       └── jwt.strategy.ts
├── campus/                  # Campus CRUD
│   ├── campus.service.ts
│   ├── campus.controller.ts
│   └── campus.module.ts
├── role/                    # Role CRUD
│   ├── role.service.ts
│   ├── role.controller.ts
│   └── role.module.ts
├── user/                    # User CRUD
│   ├── user.service.ts
│   ├── user.controller.ts
│   └── user.module.ts
├── entities/               # Database entities
│   ├── campus.entity.ts
│   ├── role.entity.ts
│   ├── user.entity.ts
│   └── user-profile.entity.ts
├── dtos/                   # Data validation
│   ├── campus.dto.ts
│   ├── role.dto.ts
│   ├── user.dto.ts
│   └── user-profile.dto.ts
├── config/
│   └── typeorm.config.ts  # Database config
├── app.module.ts          # Root module
├── main.ts               # Application entry
└── app.controller.ts     # Root controller
```

---

## 🛠️ Development Commands

```bash
# Start with hot reload
npm run start:dev

# Build for production
npm run build

# Start production build
npm run start:prod

# Run tests
npm test

# Run e2e tests
npm run test:e2e

# Format code
npm run format

# Lint code
npm run lint
```

---

## 🐛 Troubleshooting

### "Port 3000 already in use"

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID {PID} /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### "Cannot connect to database"

1. Check MySQL is running
2. Verify DB credentials in `.env.local`
3. Ensure database exists: `CREATE DATABASE alumni_web;`

### "Token expired"

Get a new token by logging in again. Token expiration is 24 hours.

---

## 📞 Support

For issues or questions, refer to:

- [NestJS Docs](https://docs.nestjs.com)
- [TypeORM Docs](https://typeorm.io)
- [JWT Docs](https://jwt.io)

---

## ✅ Ready to Deploy!

Your backend is production-ready. Make sure to:

1. ✅ Change `JWT_SECRET` to a strong random string
2. ✅ Use environment-specific configs
3. ✅ Enable database SSL
4. ✅ Add monitoring/logging
5. ✅ Setup CI/CD pipeline

**Happy coding! 🚀**
