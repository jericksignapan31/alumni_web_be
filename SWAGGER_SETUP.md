# 📚 Swagger API Documentation Setup

Swagger UI ay naka-setup na! Pwede mo na i-test ang lahat ng APIs through Swagger UI.

## 🚀 How to Access Swagger

Once the server is running:

```
http://localhost:3000/api/docs
```

Or if using custom port:

```
http://localhost:PORT/api/docs
```

## 🧪 Testing APIs with Swagger

1. **Start the development server:**

   ```bash
   npm run start:dev
   ```

2. **Open Swagger UI in your browser:**

   ```
   http://localhost:3000/api/docs
   ```

3. **Test the endpoints:**
   - Click on any endpoint
   - Click "Try it out" button
   - Click "Execute" to test
   - See the response below

## 📋 Available Endpoints

### Health Check

- **GET** `/api/health`
- Returns API health status with timestamp and version
- Response time: ~7-8ms

### Welcome

- **GET** `/api`
- Returns welcome message

## ✨ Swagger Features

- ✅ Full API documentation
- ✅ Interactive API testing
- ✅ Request/Response examples
- ✅ Auto-generated from code decorators
- ✅ Type definitions visible
- ✅ Quick testing without external tools

## 📝 API Response Examples

### Health Check Response

```json
{
  "status": "ok",
  "timestamp": "2025-12-13T12:00:00.000Z",
  "version": "0.0.1",
  "environment": "development"
}
```

### Welcome Response

```
Alumni Web API - Backend Service
```

## 🛠️ Swagger Configuration

The Swagger documentation is configured in `src/main.ts`:

- Title: Alumni Web API
- Description: Alumni Web Platform Backend API
- Version: 0.0.1
- API endpoints are tagged and documented with decorators

## 💡 Tips

- Use Swagger UI for development and testing
- All endpoints are documented with descriptions
- Request/response schemas are auto-generated
- Export API specs as JSON: `/api/docs-json`
- Export API specs as YAML: `/api/docs-yaml`

---

**Enjoy testing your APIs! 🎉**
