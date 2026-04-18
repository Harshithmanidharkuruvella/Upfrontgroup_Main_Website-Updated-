# API Documentation

## Base URL

- Development: `http://localhost:3000/api`
- Production: `https://your-domain.com/api`

## Authentication

Most admin endpoints require authentication via Google OAuth.

### Authentication Flow

1. Redirect user to `/api/auth/google`
2. User authenticates with Google
3. Google redirects to `/api/auth/google/callback`
4. Session cookie is set
5. Use session cookie for subsequent requests

## Endpoints

### Health Check

#### GET /api/health

Check if the API server is running.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

### Jobs

#### GET /api/jobs

Get all active job postings.

**Query Parameters:**
- `status` (optional): Filter by status (`active`, `closed`)
- `limit` (optional): Number of results (default: 50)
- `offset` (optional): Pagination offset (default: 0)

**Response:**
```json
{
  "jobs": [
    {
      "id": "uuid",
      "title": "Senior Full Stack Developer",
      "department": "Engineering",
      "location": "Remote",
      "type": "Full-time",
      "description": "Job description...",
      "requirements": ["Requirement 1", "Requirement 2"],
      "responsibilities": ["Responsibility 1", "Responsibility 2"],
      "salary_range": "$120k - $180k",
      "status": "active",
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 10,
  "limit": 50,
  "offset": 0
}
```

#### GET /api/jobs/:id

Get a specific job posting.

**Response:**
```json
{
  "id": "uuid",
  "title": "Senior Full Stack Developer",
  "department": "Engineering",
  "location": "Remote",
  "type": "Full-time",
  "description": "Job description...",
  "requirements": ["Requirement 1", "Requirement 2"],
  "responsibilities": ["Responsibility 1", "Responsibility 2"],
  "salary_range": "$120k - $180k",
  "status": "active",
  "created_at": "2024-01-01T00:00:00.000Z",
  "updated_at": "2024-01-01T00:00:00.000Z"
}
```

#### POST /api/jobs (Admin Only)

Create a new job posting.

**Request Body:**
```json
{
  "title": "Senior Full Stack Developer",
  "department": "Engineering",
  "location": "Remote",
  "type": "Full-time",
  "description": "Job description...",
  "requirements": ["Requirement 1", "Requirement 2"],
  "responsibilities": ["Responsibility 1", "Responsibility 2"],
  "salary_range": "$120k - $180k"
}
```

**Response:** 201 Created

#### PUT /api/jobs/:id (Admin Only)

Update a job posting.

**Request Body:** Same as POST

**Response:** 200 OK

#### DELETE /api/jobs/:id (Admin Only)

Delete a job posting.

**Response:** 204 No Content

---

### Applications

#### POST /api/applications

Submit a job application.

**Request Body (multipart/form-data):**
- `job_id`: UUID of the job
- `first_name`: string
- `last_name`: string
- `email`: string
- `phone`: string
- `cover_letter`: string
- `resume`: file (PDF, max 5MB)

**Response:** 201 Created

#### GET /api/admin/applications (Admin Only)

Get all job applications.

**Query Parameters:**
- `job_id` (optional): Filter by job
- `status` (optional): Filter by status
- `limit` (optional): Number of results
- `offset` (optional): Pagination offset

**Response:**
```json
{
  "applications": [
    {
      "id": "uuid",
      "job_id": "uuid",
      "job_title": "Senior Full Stack Developer",
      "first_name": "John",
      "last_name": "Doe",
      "email": "john@example.com",
      "phone": "+1234567890",
      "cover_letter": "Cover letter text...",
      "resume_url": "https://...",
      "status": "pending",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 50,
  "limit": 50,
  "offset": 0
}
```

---

### Clients

#### GET /api/clients

Get all clients/partners.

**Response:**
```json
{
  "clients": [
    {
      "id": "uuid",
      "name": "Company Name",
      "logo_url": "https://...",
      "description": "Client description...",
      "project_description": "Project details...",
      "website": "https://company.com",
      "order": 1,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST /api/clients (Admin Only)

Create a new client entry.

#### PUT /api/clients/:id (Admin Only)

Update a client entry.

#### DELETE /api/clients/:id (Admin Only)

Delete a client entry.

---

### Testimonials

#### GET /api/testimonials

Get all testimonials.

**Response:**
```json
{
  "testimonials": [
    {
      "id": "uuid",
      "author": "John Doe",
      "role": "CEO",
      "company": "Company Name",
      "content": "Testimonial text...",
      "rating": 5,
      "avatar_url": "https://...",
      "order": 1,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST /api/testimonials (Admin Only)

Create a new testimonial.

#### PUT /api/testimonials/:id (Admin Only)

Update a testimonial.

#### DELETE /api/testimonials/:id (Admin Only)

Delete a testimonial.

---

### FAQs

#### GET /api/faqs

Get all FAQs.

**Response:**
```json
{
  "faqs": [
    {
      "id": "uuid",
      "question": "What is UpFront?",
      "answer": "Answer text...",
      "category": "General",
      "order": 1,
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### POST /api/faqs (Admin Only)

Create a new FAQ.

#### PUT /api/faqs/:id (Admin Only)

Update a FAQ.

#### DELETE /api/faqs/:id (Admin Only)

Delete a FAQ.

---

### Content

#### GET /api/content

Get all content entries.

**Response:**
```json
{
  "content": [
    {
      "key": "about_mission",
      "value": "Our mission is...",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### GET /api/content/:key

Get specific content by key.

#### PUT /api/content/:key (Admin Only)

Update content.

---

### Contact

#### POST /api/contact

Submit a contact form.

**Request Body:**
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "company": "Company Name",
  "role_type": "equity",
  "message": "Message text..."
}
```

**Response:** 201 Created

---

### Authentication

#### GET /api/auth/google

Initiate Google OAuth flow.

#### GET /api/auth/google/callback

OAuth callback endpoint.

#### GET /api/auth/me

Get current authenticated user.

**Response:**
```json
{
  "id": "uuid",
  "email": "admin@upfront.com",
  "name": "Admin User",
  "avatar_url": "https://..."
}
```

#### POST /api/auth/logout

Logout current user.

**Response:** 200 OK

---

## Error Responses

All errors follow this format:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {}
  }
}
```

### Common Error Codes

- `400` - Bad Request (validation error)
- `401` - Unauthorized (not authenticated)
- `403` - Forbidden (not authorized)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `422` - Unprocessable Entity (validation error)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

## Rate Limiting

- Public endpoints: 100 requests per 15 minutes per IP
- Authenticated endpoints: 1000 requests per 15 minutes per user

## CORS

The API accepts requests from:
- Development: `http://localhost:5173`
- Production: `https://your-domain.com`

## Notes

- All timestamps are in ISO 8601 format (UTC)
- All IDs are UUIDs
- File uploads are limited to 5MB
- Supported file types for resumes: PDF only
