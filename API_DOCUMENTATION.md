# 🔐 Alumni Web API - Complete Authentication & CRUD System

## 📋 Overview

Complete NestJS backend with:

- ✅ Secure JWT-based authentication
- ✅ Password hashing with bcryptjs
- ✅ User registration with validation
- ✅ Full CRUD operations for: Campus, Role, User, User Profile
- ✅ Role-based access control
- ✅ Swagger API documentation

---

## 🚀 Setup Instructions

### 1. Database Setup

Create MySQL database and tables:

```sql
CREATE TABLE campus (
    campus_id      INT AUTO_INCREMENT PRIMARY KEY,
    campus_name    VARCHAR(100) NOT NULL,
    location       VARCHAR(255) NOT NULL,
    created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE role (
    role_id      INT AUTO_INCREMENT PRIMARY KEY,
    role_name    VARCHAR(50) NOT NULL,
    description  VARCHAR(255),
    created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE user (
    user_id       INT AUTO_INCREMENT PRIMARY KEY,
    first_name    VARCHAR(100) NOT NULL,
    last_name     VARCHAR(100) NOT NULL,
    middle_name   VARCHAR(100),
    email         VARCHAR(150) UNIQUE NOT NULL,
    password      VARCHAR(255) NOT NULL,
    campus_id     INT NOT NULL,
    role_id       INT NOT NULL,
    position      VARCHAR(150),
    is_verified   BOOLEAN DEFAULT FALSE,
    created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_user_campus
        FOREIGN KEY (campus_id) REFERENCES campus(campus_id),
    CONSTRAINT fk_user_role
        FOREIGN KEY (role_id) REFERENCES role(role_id)
);

CREATE TABLE user_profile (
    profile_id      INT AUTO_INCREMENT PRIMARY KEY,
    user_id         INT NOT NULL UNIQUE,
    birthday        DATE,
    profile         VARCHAR(255),
    gender          VARCHAR(50),
    address         VARCHAR(255),
    phone_number    VARCHAR(50),
    employment_status VARCHAR(100),
    company_name    VARCHAR(255),
    position        VARCHAR(255),
    bio             TEXT,
    photo_url       VARCHAR(255),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_profile_user
        FOREIGN KEY (user_id) REFERENCES user(user_id)
);
```

### 2. Environment Configuration

Update `.env.local`:

```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_NAME=alumni_web
JWT_SECRET=your-super-secret-key
```

### 3. Start Development Server

```bash
npm run start:dev
```

Access Swagger at: `http://localhost:3000/api/docs`

---

## 🔑 Authentication API

### Register User

**POST** `/api/auth/register`

```json
{
  "first_name": "John",
  "last_name": "Doe",
  "middle_name": "Michael",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "campus_id": 1,
  "role_id": 2,
  "position": "Developer"
}
```

**Response:**

```json
{
  "message": "User registered successfully",
  "user": {
    "user_id": 1,
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login User

**POST** `/api/auth/login`

```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response:**

```json
{
  "message": "Login successful",
  "user": {
    "user_id": 1,
    "email": "john@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "role": "Developer",
    "campus": "Main Campus"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Get Profile

**GET** `/api/auth/profile`

**Headers:**

```
Authorization: Bearer {token}
```

---

## 🏛️ Campus API (CRUD)

### Create Campus

**POST** `/api/campus`

```json
{
  "campus_name": "Main Campus",
  "location": "123 University Ave, City"
}
```

### Get All Campuses

**GET** `/api/campus`

### Get Campus by ID

**GET** `/api/campus/{id}`

### Update Campus

**PUT** `/api/campus/{id}`

```json
{
  "campus_name": "Main Campus Updated",
  "location": "456 University Ave, City"
}
```

### Delete Campus

**DELETE** `/api/campus/{id}`

---

## 👤 Role API (CRUD)

### Create Role

**POST** `/api/role`

```json
{
  "role_name": "Admin",
  "description": "Administrator role with full access"
}
```

### Get All Roles

**GET** `/api/role`

### Get Role by ID

**GET** `/api/role/{id}`

### Update Role

**PUT** `/api/role/{id}`

### Delete Role

**DELETE** `/api/role/{id}`

---

## 👥 User API (CRUD)

### Get All Users

**GET** `/api/user`

**Headers:**

```
Authorization: Bearer {token}
```

### Get User by ID

**GET** `/api/user/{id}`

**Headers:**

```
Authorization: Bearer {token}
```

### Get User Profile

**GET** `/api/user/profile/{id}`

**Headers:**

```
Authorization: Bearer {token}
```

### Update User

**PUT** `/api/user/{id}`

```json
{
  "first_name": "Jane",
  "last_name": "Smith",
  "position": "Senior Developer"
}
```

### Update User Profile

**PUT** `/api/user/profile/{id}`

```json
{
  "birthday": "1995-05-15",
  "gender": "Female",
  "address": "123 Main Street",
  "phone_number": "+1234567890",
  "employment_status": "Employed",
  "company_name": "Tech Company Inc",
  "position": "Senior Developer",
  "bio": "Passionate developer with 5 years experience",
  "photo_url": "https://example.com/photo.jpg"
}
```

### Delete User

**DELETE** `/api/user/{id}`

**Headers:**

```
Authorization: Bearer {token}
```

---

## 🔒 Security Features

1. **Password Hashing**: Bcryptjs with salt rounds (10)
2. **JWT Authentication**: 24-hour token expiration
3. **Request Validation**: Class-validator DTOs
4. **Authorization Guards**: JWT auth guard on protected endpoints
5. **Error Handling**: Proper HTTP status codes and error messages
6. **CORS**: Enabled for development

---

## 📊 Project Structure

```
src/
  ├── auth/
  │   ├── auth.service.ts
  │   ├── auth.controller.ts
  │   ├── auth.module.ts
  │   ├── guards/
  │   │   └── jwt-auth.guard.ts
  │   └── strategies/
  │       └── jwt.strategy.ts
  ├── campus/
  │   ├── campus.service.ts
  │   ├── campus.controller.ts
  │   └── campus.module.ts
  ├── role/
  │   ├── role.service.ts
  │   ├── role.controller.ts
  │   └── role.module.ts
  ├── user/
  │   ├── user.service.ts
  │   ├── user.controller.ts
  │   └── user.module.ts
  ├── entities/
  │   ├── campus.entity.ts
  │   ├── role.entity.ts
  │   ├── user.entity.ts
  │   └── user-profile.entity.ts
  ├── dtos/
  │   ├── campus.dto.ts
  │   ├── role.dto.ts
  │   ├── user.dto.ts
  │   └── user-profile.dto.ts
  ├── config/
  │   └── typeorm.config.ts
  └── app.module.ts
```

---

## ✅ Testing with Swagger

1. Visit: `http://localhost:3000/api/docs`
2. Register a user: **POST** `/api/auth/register`
3. Login to get token: **POST** `/api/auth/login`
4. Click "Authorize" button
5. Paste token: `Bearer {your_token}`
6. Test protected endpoints!

---

## 🎯 Password Requirements

- Minimum 8 characters
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one number (0-9)
- At least one special character (@$!%\*?&)

Example: `SecurePass123!`

---

## 🚨 Important Notes

1. **Change JWT_SECRET** in production environment
2. **Change DB credentials** in production
3. **Enable SSL** for database connections in production
4. **Add rate limiting** for auth endpoints
5. **Add email verification** for registration
6. **Add password reset** functionality

---

**Your secure API is ready! 🎉**
