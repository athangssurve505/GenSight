# GenSight Backend API Documentation

## Overview
Production-ready Generative Engine Optimization (GEO) backend built with Node.js, Express, MongoDB, and integrated with Gemini & Firecrawl APIs.

## Base URL
```
http://localhost:5000/api
```

## Features
✅ User authentication with JWT  
✅ Brand GEO analysis using Gemini AI  
✅ Web scraping with Firecrawl  
✅ MongoDB persistence  
✅ RESTful API design  
✅ Error handling & validation  

---

## Authentication Endpoints

### 1. Register User
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "secure_password123",
  "confirmPassword": "secure_password123"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "createdAt": "2024-01-31T12:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "error": "Email already in use"
}
```

---

### 2. Login User
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "secure_password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "createdAt": "2024-01-31T12:00:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Invalid email or password"
}
```

---

### 3. Get Current User
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "createdAt": "2024-01-31T12:00:00.000Z"
  }
}
```

---

## GEO Analysis Endpoints

### 1. Create Analysis
**Endpoint:** `POST /geo/analyze`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "brandName": "Tesla",
  "query": "What are the best electric vehicle manufacturers?"
}
```

**Success Response (201):**
```json
{
  "message": "Analysis completed successfully",
  "analysis": {
    "id": "507f1f77bcf86cd799439011",
    "brandName": "Tesla",
    "query": "What are the best electric vehicle manufacturers?",
    "geoScore": 85,
    "mentionedInResponse": true,
    "aiResponse": "When discussing electric vehicle manufacturers, Tesla stands out as a leading company known for innovation and performance...",
    "insights": {
      "sentiment": "positive",
      "keywordMatches": ["electric", "vehicles", "innovation", "performance"],
      "recommendations": [
        "Maintain content quality and engagement",
        "Expand into new content categories"
      ],
      "performanceLevel": "Excellent",
      "mentionFrequency": 2
    },
    "createdAt": "2024-01-31T12:00:00.000Z"
  }
}
```

**Error Response (400):**
```json
{
  "error": "Brand name and query are required"
}
```

---

### 2. Get User's Analyses
**Endpoint:** `GET /geo/analyses`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 10)
- `brandName` (optional): Filter by brand name

**Example:** `GET /geo/analyses?page=1&limit=5&brandName=Tesla`

**Success Response (200):**
```json
{
  "analyses": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "brandName": "Tesla",
      "query": "What are the best electric vehicle manufacturers?",
      "geoScore": 85,
      "mentionedInResponse": true,
      "createdAt": "2024-01-31T12:00:00.000Z"
    }
  ],
  "pagination": {
    "total": 15,
    "page": 1,
    "limit": 5,
    "pages": 3
  }
}
```

---

### 3. Get Single Analysis
**Endpoint:** `GET /geo/analyses/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "analysis": {
    "_id": "507f1f77bcf86cd799439011",
    "userId": "507f1f77bcf86cd799439012",
    "brandName": "Tesla",
    "query": "What are the best electric vehicle manufacturers?",
    "geoScore": 85,
    "mentionedInResponse": true,
    "insights": {
      "sentiment": "positive",
      "keywordMatches": ["electric", "vehicles"],
      "recommendations": ["Maintain quality", "Expand reach"],
      "performanceLevel": "Excellent"
    },
    "createdAt": "2024-01-31T12:00:00.000Z"
  }
}
```

---

### 4. Get Statistics
**Endpoint:** `GET /geo/statistics`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "totalAnalyses": 25,
  "averageGeoScore": 72,
  "brandsMentioned": 18,
  "topPerformers": [
    {
      "brandName": "Tesla",
      "geoScore": 95,
      "createdAt": "2024-01-31T12:00:00.000Z"
    },
    {
      "brandName": "Apple",
      "geoScore": 88,
      "createdAt": "2024-01-30T10:00:00.000Z"
    }
  ]
}
```

---

### 5. Delete Analysis
**Endpoint:** `DELETE /geo/analyses/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
  "message": "Analysis deleted successfully"
}
```

**Error Response (404):**
```json
{
  "error": "Analysis not found"
}
```

---

## GEO Score Calculation

The GEO Score (0-100) is calculated based on:

1. **Brand Mention Presence (30 points)**
   - Brand is mentioned: +30
   - Multiple mentions: +2 per mention (max 10 bonus)

2. **Position in Response (20 points)**
   - Earlier mentions score higher
   - Formula: 20 - (position / total_length × 20)

3. **Context Relevance (30 points)**
   - Base: 15 points
   - Keyword matches: +3 per match (max 15 bonus)

4. **Sentiment Analysis (20 points)**
   - Positive context: 15
   - Neutral context: 10
   - Negative context: 5

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- `200` - Success
- `201` - Resource created
- `400` - Bad request (validation error)
- `401` - Unauthorized (no/invalid token)
- `404` - Not found
- `500` - Server error

**Error Response Format:**
```json
{
  "error": "Error message",
  "details": "Additional details (optional)"
}
```

---

## Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB v4.4+
- Gemini API key
- Firecrawl API key

### Installation
```bash
cd backend
npm install
cp .env.example .env
```

### Configure Environment
Edit `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/gensight
JWT_SECRET=your-secret-key
GEMINI_API_KEY=your-gemini-key
FIRECRAWL_API_KEY=your-firecrawl-key
FRONTEND_URL=http://localhost:5173
```

### Run Server
```bash
npm start
```

Server runs on `http://localhost:5000`

---

## Example Workflow

### 1. Register & Login
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "analyzer",
    "email": "analyzer@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Save the token from response
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 2. Create Analysis
```bash
curl -X POST http://localhost:5000/api/geo/analyze \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "brandName": "Tesla",
    "query": "What are the best electric vehicles?"
  }'
```

### 3. Get Statistics
```bash
curl -X GET http://localhost:5000/api/geo/statistics \
  -H "Authorization: Bearer $TOKEN"
```

---

## Architecture

```
backend/
├── src/
│   ├── models/           # Mongoose schemas
│   │   ├── User.js
│   │   └── Analysis.js
│   ├── controllers/      # Business logic
│   │   ├── authController.js
│   │   └── geoController.js
│   ├── routes/          # API endpoints
│   │   ├── auth.js
│   │   └── geo.js
│   ├── middleware/      # Auth, error handling
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── services/        # External API integration
│   │   ├── FirecrawlService.js
│   │   ├── GeminiService.js
│   │   └── GEOAnalysisService.js
│   ├── app.js          # Express app setup
│   └── server.js       # Server entry point
├── config/
│   └── database.js     # MongoDB connection
├── .env                # Environment variables
├── package.json        # Dependencies
└── README.md          # This file
```

---

## Security Features

✅ JWT authentication  
✅ Password hashing with bcrypt  
✅ CORS protection  
✅ Helmet security headers  
✅ Environment variable protection  
✅ Input validation  
✅ Error handling (no sensitive data leak)

---

## Future Enhancements

- [ ] Rate limiting
- [ ] API key management
- [ ] Advanced analytics dashboard
- [ ] Batch analysis
- [ ] WebSocket for real-time updates
- [ ] API documentation with Swagger
- [ ] Email verification
- [ ] Password reset flow
- [ ] Two-factor authentication
- [ ] Data export (CSV/JSON)

---

## Support

For issues or questions, please check:
1. `.env` configuration
2. MongoDB connection
3. API key validity
4. Network connectivity

---

**Last Updated:** January 31, 2024  
**Version:** 1.0.0
