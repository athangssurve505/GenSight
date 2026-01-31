# GenSight Backend - Quick Start Guide

## ✅ What's Been Built

Your production-ready backend is complete and running! Here's what you have:

### 📁 Complete File Structure
```
backend/
├── src/
│   ├── app.js                    # Express app configuration
│   ├── server.js                 # Server entry point
│   ├── models/
│   │   ├── User.js              # User schema with bcrypt
│   │   └── Analysis.js          # Analysis result schema
│   ├── controllers/
│   │   ├── authController.js    # Auth logic (register/login)
│   │   └── geoController.js     # GEO analysis logic
│   ├── routes/
│   │   ├── auth.js              # Auth endpoints
│   │   └── geo.js               # GEO endpoints
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication
│   │   └── errorHandler.js      # Global error handler
│   └── services/
│       ├── FirecrawlService.js  # Web scraping API
│       ├── GeminiService.js     # AI response generation
│       └── GEOAnalysisService.js # Score calculation
├── config/
│   └── database.js              # MongoDB connection
├── package.json                 # Dependencies
├── .env                         # Configuration (dev)
├── .env.example                 # Configuration template
└── README.md                    # Full API documentation
```

### 🚀 Running the Backend

```bash
cd backend
npm start
```

**Output:**
```
✅ MongoDB connected successfully
🚀 Server running on port 5000 in development mode
```

### 🔐 Authentication

**Register:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 📊 Create GEO Analysis

```bash
curl -X POST http://localhost:5000/api/geo/analyze \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "brandName": "Tesla",
    "query": "What are the best electric vehicles?"
  }'
```

### ⚙️ Configuration (.env)

Edit `backend/.env` with your actual API keys:

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/gensight

# JWT
JWT_SECRET=dev-secret-key-change-in-production
JWT_EXPIRY=7d

# API Keys
GEMINI_API_KEY=your-actual-gemini-key
FIRECRAWL_API_KEY=your-actual-firecrawl-key

# Frontend
FRONTEND_URL=http://localhost:5173
```

---

## 📚 API Endpoints Summary

### Authentication (`/api/auth`)
- `POST /register` - Create new account
- `POST /login` - Login with credentials
- `GET /me` - Get current user (requires JWT)

### GEO Analysis (`/api/geo`)
- `POST /analyze` - Run brand analysis
- `GET /analyses` - Get all analyses (paginated)
- `GET /analyses/:id` - Get single analysis
- `DELETE /analyses/:id` - Delete analysis
- `GET /statistics` - Get user statistics

---

## 🔧 How It Works

### 1. User Submits Brand & Query
```json
{
  "brandName": "Apple",
  "query": "What is the best tech company?"
}
```

### 2. Backend Processes
1. **GeminiService** generates AI response to query
2. **GEOAnalysisService** analyzes if brand is mentioned
3. **Score Calculation** (0-100 based on):
   - Brand mention presence (30 pts)
   - Position in response (20 pts)
   - Context relevance (30 pts)
   - Sentiment analysis (20 pts)

### 3. Results Saved to Database
```json
{
  "brandName": "Apple",
  "geoScore": 85,
  "mentionedInResponse": true,
  "insights": {
    "sentiment": "positive",
    "keywordMatches": ["tech", "innovation"],
    "recommendations": ["Maintain quality", "Expand reach"]
  }
}
```

---

## 🔐 Security Features

✅ JWT token-based authentication  
✅ Passwords hashed with bcrypt (10 salt rounds)  
✅ CORS protection configured  
✅ Helmet security headers  
✅ Environment variable protection  
✅ Input validation on all endpoints  
✅ Global error handling (no sensitive data leaks)  

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | Node.js v16+ |
| **Framework** | Express 4.18 |
| **Database** | MongoDB 4.4+ |
| **Authentication** | JWT + bcryptjs |
| **Security** | Helmet, CORS |
| **API Clients** | Axios |
| **Dev Tools** | Nodemon |

---

## 📝 Git Branch

You're working on: **`idhant/backend`**

Current commit:
```
fda75d3 feat: Production-ready GEO backend with auth, services, and APIs
```

To push to remote:
```bash
git push -u origin idhant/backend
```

---

## 🎯 What's Next?

1. **Add API Keys** in `.env`:
   - Get Gemini key from Google AI Studio
   - Get Firecrawl key from Firecrawl dashboard

2. **Test API** with provided curl examples

3. **Frontend Integration** (handled by other developer):
   - Connect to `http://localhost:5000/api`
   - Send JWT token in Authorization header

4. **Database Setup**:
   - If using MongoDB Atlas, update `MONGODB_URI`
   - If local, ensure MongoDB is running

---

## 📖 Full Documentation

See `backend/README.md` for:
- Complete API documentation
- All endpoint details with examples
- Error handling reference
- GEO score calculation formula
- Architecture overview
- Future enhancement ideas

---

## ✨ Key Features

### Authentication
- Secure register/login
- JWT token generation
- Password hashing
- User profile retrieval

### GEO Analysis
- AI-powered brand analysis
- Real-time insights
- Historical tracking
- Performance statistics
- Recommendation engine

### Data Management
- Full CRUD operations
- Pagination support
- Filtering by brand
- User-isolated data

### External Integrations
- Firecrawl API (web scraping)
- Gemini API (AI responses)
- Extensible service architecture

---

## 🚨 Troubleshooting

**Server won't start?**
- Check MongoDB is running
- Verify `.env` configuration
- Check port 5000 is available

**API returns 401 Unauthorized?**
- Ensure JWT token is in Authorization header
- Format: `Authorization: Bearer <token>`
- Check token hasn't expired

**Analysis fails?**
- Verify Gemini/Firecrawl API keys in `.env`
- Check internet connection
- See server logs for details

---

**Backend is ready for development! 🚀**

Happy coding! 💻
