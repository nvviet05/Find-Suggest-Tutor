# Find/Suggest Tutor - API Documentation

Complete API reference for the Find/Suggest Tutor module. All endpoints are accessed through tRPC at `/api/trpc` and are fully type-safe with TypeScript.

## Table of Contents

- [Getting Started](#getting-started)
- [API Overview](#api-overview)
- [Tutor Endpoints](#tutor-endpoints)
- [Session Endpoints](#session-endpoints)
- [Feedback Endpoints](#feedback-endpoints)
- [Data Models](#data-models)
- [Error Handling](#error-handling)
- [Usage Examples](#usage-examples)

## Getting Started

### Base URL

All API calls go through the tRPC endpoint:
```
http://localhost:3000/api/trpc
```

### Authentication

Currently, the module uses hardcoded student IDs. In production, integrate with your authentication system.

### Response Format

All responses are automatically serialized with SuperJSON, which preserves Date objects and other complex types.

## API Overview

The API is organized into three main routers:

| Router | Purpose |
|--------|---------|
| `tutor` | Tutor discovery and information |
| `session` | Session booking and management |
| `feedback` | Feedback submission and retrieval |

## Tutor Endpoints

### 1. List All Tutors

**Endpoint**: `tutor.list`  
**Type**: Query  
**Authentication**: Public

Get a list of all available tutors.

**Request**:
```typescript
const tutors = await trpc.tutor.list.useQuery();
```

**Response**:
```typescript
Tutor[]
```

**Example Response**:
```json
[
  {
    "id": "tutor-001",
    "name": "Dr. Nguyễn Văn A",
    "email": "nguyen.a@hcmut.edu.vn",
    "department": "Faculty of Applied Mathematics",
    "expertise": ["Mathematics", "Calculus", "Linear Algebra"],
    "bio": "Experienced mathematics tutor with 8 years of teaching experience...",
    "rating": 4.8,
    "yearsOfExperience": 8,
    "meetingType": ["online", "in-person"],
    "availability": ["Monday", "Wednesday", "Friday"],
    "imageUrl": "https://example.com/tutor-001.jpg"
  },
  ...
]
```

**Status Codes**:
- `200`: Success

---

### 2. Search Tutors

**Endpoint**: `tutor.search`  
**Type**: Query  
**Authentication**: Public

Search tutors by name or expertise.

**Request**:
```typescript
const results = await trpc.tutor.search.useQuery({
  query?: string;        // Optional: search by name
  expertise?: string;    // Optional: filter by expertise
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `query` | string | No | Search tutors by name (case-insensitive) |
| `expertise` | string | No | Filter by expertise area (exact match) |

**Response**:
```typescript
Tutor[]
```

**Examples**:

Search by name:
```typescript
const results = await trpc.tutor.search.useQuery({
  query: "Nguyễn"
});
// Returns tutors with "Nguyễn" in their name
```

Filter by expertise:
```typescript
const mathTutors = await trpc.tutor.search.useQuery({
  expertise: "Mathematics"
});
// Returns all tutors who teach Mathematics
```

Combined search:
```typescript
const results = await trpc.tutor.search.useQuery({
  query: "Dr.",
  expertise: "Physics"
});
// Returns tutors with "Dr." in name AND teach Physics
```

**Status Codes**:
- `200`: Success (returns empty array if no matches)

---

### 3. Get Tutor by ID

**Endpoint**: `tutor.getById`  
**Type**: Query  
**Authentication**: Public

Get detailed information about a specific tutor.

**Request**:
```typescript
const tutor = await trpc.tutor.getById.useQuery({
  id: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Tutor ID (e.g., "tutor-001") |

**Response**:
```typescript
Tutor | null
```

**Example**:
```typescript
const tutor = await trpc.tutor.getById.useQuery({
  id: "tutor-001"
});

// Response:
{
  "id": "tutor-001",
  "name": "Dr. Nguyễn Văn A",
  "email": "nguyen.a@hcmut.edu.vn",
  "department": "Faculty of Applied Mathematics",
  "expertise": ["Mathematics", "Calculus", "Linear Algebra"],
  "bio": "Experienced mathematics tutor with 8 years of teaching experience...",
  "rating": 4.8,
  "yearsOfExperience": 8,
  "meetingType": ["online", "in-person"],
  "availability": ["Monday", "Wednesday", "Friday"],
  "imageUrl": "https://example.com/tutor-001.jpg"
}
```

**Status Codes**:
- `200`: Success
- `404`: Tutor not found (returns null)

---

### 4. Get Personalized Tutor Suggestions

**Endpoint**: `tutor.suggest`  
**Type**: Query  
**Authentication**: Public

Get AI-like personalized tutor recommendations based on student learning needs.

**Request**:
```typescript
const suggestions = await trpc.tutor.suggest.useQuery({
  supportNeeds: string[];                    // Required: subjects needed
  preferredMeetingType?: "online" | "in-person";  // Optional: filter by meeting type
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `supportNeeds` | string[] | Yes | Array of subjects/topics needed (e.g., ["Calculus", "Linear Algebra"]) |
| `preferredMeetingType` | "online" \| "in-person" | No | Filter suggestions by meeting type |

**Response**:
```typescript
Tutor[]  // Top 5 matching tutors, sorted by match score (highest first)
```

**Matching Algorithm**:
1. Calculates match score based on expertise overlap
2. Weights by tutor rating (higher rating = higher score)
3. Returns top 5 tutors sorted by score
4. If no matches found, returns all tutors sorted by rating

**Examples**:

Get suggestions for Calculus and Linear Algebra:
```typescript
const tutors = await trpc.tutor.suggest.useQuery({
  supportNeeds: ["Calculus", "Linear Algebra"]
});

// Returns tutors with matching expertise, sorted by relevance
```

Get online tutors for Programming:
```typescript
const tutors = await trpc.tutor.suggest.useQuery({
  supportNeeds: ["Programming", "Python"],
  preferredMeetingType: "online"
});

// Returns online tutors who teach Programming/Python
```

**Response Example**:
```json
[
  {
    "id": "tutor-003",
    "name": "Lê Văn C",
    "expertise": ["Programming", "Python", "Data Structures"],
    "rating": 4.9,
    "matchScore": 95,
    ...
  },
  {
    "id": "tutor-001",
    "name": "Dr. Nguyễn Văn A",
    "expertise": ["Mathematics", "Calculus"],
    "rating": 4.8,
    "matchScore": 75,
    ...
  }
]
```

**Status Codes**:
- `200`: Success
- `400`: Invalid input (empty supportNeeds)

---

## Session Endpoints

### 1. List All Sessions

**Endpoint**: `session.list`  
**Type**: Query  
**Authentication**: Public

Get all sessions in the system.

**Request**:
```typescript
const sessions = await trpc.session.list.useQuery();
```

**Response**:
```typescript
Session[]
```

**Status Codes**:
- `200`: Success

---

### 2. Get Sessions by Student

**Endpoint**: `session.getByStudent`  
**Type**: Query  
**Authentication**: Public

Get all sessions for a specific student.

**Request**:
```typescript
const sessions = await trpc.session.getByStudent.useQuery({
  studentId: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `studentId` | string | Yes | Student ID (e.g., "student-001") |

**Response**:
```typescript
Session[]
```

**Example**:
```typescript
const mySessions = await trpc.session.getByStudent.useQuery({
  studentId: "student-001"
});

// Response:
[
  {
    "id": "session-001",
    "tutorId": "tutor-001",
    "studentId": "student-001",
    "date": "2025-12-15",
    "time": "14:00",
    "duration": 60,
    "type": "online",
    "status": "scheduled",
    "topic": "Calculus Review",
    "notes": "Focus on derivatives and integrals",
    "createdAt": "2025-11-27T12:00:00Z"
  }
]
```

**Status Codes**:
- `200`: Success (returns empty array if no sessions)

---

### 3. Get Sessions by Tutor

**Endpoint**: `session.getByTutor`  
**Type**: Query  
**Authentication**: Public

Get all sessions for a specific tutor.

**Request**:
```typescript
const sessions = await trpc.session.getByTutor.useQuery({
  tutorId: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `tutorId` | string | Yes | Tutor ID (e.g., "tutor-001") |

**Response**:
```typescript
Session[]
```

**Status Codes**:
- `200`: Success

---

### 4. Book a Session

**Endpoint**: `session.book`  
**Type**: Mutation  
**Authentication**: Public (in production, should be protected)

Book a new tutoring session.

**Request**:
```typescript
const session = await trpc.session.book.useMutation().mutateAsync({
  tutorId: string;
  studentId: string;
  date: string;                    // Format: YYYY-MM-DD
  time: string;                    // Format: HH:MM
  duration: number;                // Minutes (e.g., 60, 90, 120)
  type: "online" | "in-person";
  topic: string;
  location?: string;               // Required if type is "in-person"
  notes?: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `tutorId` | string | Yes | Tutor ID |
| `studentId` | string | Yes | Student ID |
| `date` | string | Yes | Session date (YYYY-MM-DD format) |
| `time` | string | Yes | Session start time (HH:MM format, 24-hour) |
| `duration` | number | Yes | Session duration in minutes |
| `type` | string | Yes | "online" or "in-person" |
| `topic` | string | Yes | Session topic/subject |
| `location` | string | No | Physical location (required for in-person) |
| `notes` | string | No | Additional notes or instructions |

**Response**:
```typescript
{
  id: string;
  tutorId: string;
  studentId: string;
  date: string;
  time: string;
  duration: number;
  type: "online" | "in-person";
  status: "scheduled";
  topic: string;
  location?: string;
  notes?: string;
  createdAt: string;
}
```

**Example**:
```typescript
const newSession = await trpc.session.book.useMutation().mutateAsync({
  tutorId: "tutor-001",
  studentId: "student-001",
  date: "2025-12-20",
  time: "14:00",
  duration: 60,
  type: "online",
  topic: "Calculus Derivatives",
  notes: "Please prepare exercises on chain rule"
});

// Response:
{
  "id": "session-123",
  "tutorId": "tutor-001",
  "studentId": "student-001",
  "date": "2025-12-20",
  "time": "14:00",
  "duration": 60,
  "type": "online",
  "status": "scheduled",
  "topic": "Calculus Derivatives",
  "notes": "Please prepare exercises on chain rule",
  "createdAt": "2025-11-27T12:30:00Z"
}
```

**Validation**:
- `date` must be in YYYY-MM-DD format
- `time` must be in HH:MM format (00:00 - 23:59)
- `duration` must be positive number
- `location` is required if `type` is "in-person"
- `topic` cannot be empty

**Status Codes**:
- `200`: Success
- `400`: Validation error
- `404`: Tutor or student not found

---

### 5. Cancel a Session

**Endpoint**: `session.cancel`  
**Type**: Mutation  
**Authentication**: Public (in production, should be protected)

Cancel a scheduled session.

**Request**:
```typescript
const cancelled = await trpc.session.cancel.useMutation().mutateAsync({
  sessionId: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `sessionId` | string | Yes | Session ID to cancel |

**Response**:
```typescript
Session | null
```

**Example**:
```typescript
const cancelled = await trpc.session.cancel.useMutation().mutateAsync({
  sessionId: "session-001"
});

// Response:
{
  "id": "session-001",
  "status": "cancelled",
  ...
}
```

**Status Codes**:
- `200`: Success
- `404`: Session not found

---

## Feedback Endpoints

### 1. List All Feedback

**Endpoint**: `feedback.list`  
**Type**: Query  
**Authentication**: Public

Get all feedback in the system.

**Request**:
```typescript
const feedbacks = await trpc.feedback.list.useQuery();
```

**Response**:
```typescript
Feedback[]
```

**Status Codes**:
- `200`: Success

---

### 2. Get Feedback by Tutor

**Endpoint**: `feedback.getByTutor`  
**Type**: Query  
**Authentication**: Public

Get all feedback for a specific tutor.

**Request**:
```typescript
const feedbacks = await trpc.feedback.getByTutor.useQuery({
  tutorId: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `tutorId` | string | Yes | Tutor ID |

**Response**:
```typescript
Feedback[]
```

**Example**:
```typescript
const tutorFeedback = await trpc.feedback.getByTutor.useQuery({
  tutorId: "tutor-001"
});

// Response:
[
  {
    "id": "feedback-001",
    "sessionId": "session-001",
    "studentId": "student-001",
    "tutorId": "tutor-001",
    "rating": 5,
    "comment": "Excellent tutor! Very clear explanations...",
    "createdAt": "2025-11-27T15:00:00Z"
  }
]
```

**Status Codes**:
- `200`: Success

---

### 3. Submit Feedback

**Endpoint**: `feedback.submit`  
**Type**: Mutation  
**Authentication**: Public (in production, should be protected)

Submit feedback for a completed session.

**Request**:
```typescript
const feedback = await trpc.feedback.submit.useMutation().mutateAsync({
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number;        // 1-5
  comment: string;
});
```

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `sessionId` | string | Yes | Session ID |
| `studentId` | string | Yes | Student ID |
| `tutorId` | string | Yes | Tutor ID |
| `rating` | number | Yes | Rating from 1 to 5 |
| `comment` | string | Yes | Feedback comment (min 10 characters) |

**Response**:
```typescript
{
  id: string;
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number;
  comment: string;
  createdAt: string;
}
```

**Example**:
```typescript
const feedback = await trpc.feedback.submit.useMutation().mutateAsync({
  sessionId: "session-001",
  studentId: "student-001",
  tutorId: "tutor-001",
  rating: 5,
  comment: "Excellent tutor! Very knowledgeable and patient. Highly recommended!"
});

// Response:
{
  "id": "feedback-123",
  "sessionId": "session-001",
  "studentId": "student-001",
  "tutorId": "tutor-001",
  "rating": 5,
  "comment": "Excellent tutor! Very knowledgeable and patient. Highly recommended!",
  "createdAt": "2025-11-27T15:30:00Z"
}
```

**Validation**:
- `rating` must be between 1 and 5
- `comment` must be at least 10 characters
- `comment` cannot exceed 500 characters

**Status Codes**:
- `200`: Success
- `400`: Validation error
- `404`: Session, student, or tutor not found

---

## Data Models

### Tutor

```typescript
interface Tutor {
  id: string;
  name: string;
  email: string;
  department: string;
  expertise: string[];           // List of subjects taught
  bio: string;
  rating: number;                // 1-5 stars
  yearsOfExperience: number;
  meetingType: ("online" | "in-person")[];
  availability: string[];        // Days of week
  imageUrl?: string;
}
```

### Session

```typescript
interface Session {
  id: string;
  tutorId: string;
  studentId: string;
  date: string;                  // YYYY-MM-DD
  time: string;                  // HH:MM
  duration: number;              // Minutes
  type: "online" | "in-person";
  status: "scheduled" | "completed" | "cancelled";
  topic: string;
  location?: string;
  notes?: string;
  createdAt: string;             // ISO 8601 timestamp
}
```

### Feedback

```typescript
interface Feedback {
  id: string;
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number;                // 1-5
  comment: string;
  createdAt: string;             // ISO 8601 timestamp
}
```

---

## Error Handling

### Error Response Format

All errors follow this format:

```typescript
{
  code: string;           // Error code (e.g., "BAD_REQUEST", "NOT_FOUND")
  message: string;        // Human-readable error message
  data?: {
    code: string;         // Detailed error code
    path: string[];       // API path where error occurred
  }
}
```

### Common Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `BAD_REQUEST` | 400 | Invalid input or validation error |
| `NOT_FOUND` | 404 | Resource not found |
| `INTERNAL_SERVER_ERROR` | 500 | Server error |

### Handling Errors in Frontend

```typescript
try {
  const tutor = await trpc.tutor.getById.useQuery({ id: "invalid" });
} catch (error) {
  if (error.code === "NOT_FOUND") {
    console.log("Tutor not found");
  } else if (error.code === "BAD_REQUEST") {
    console.log("Invalid request:", error.message);
  }
}
```

---

## Usage Examples

### Complete User Flow

#### 1. Student Searches for Tutors

```typescript
// Search for math tutors
const tutors = await trpc.tutor.search.useQuery({
  expertise: "Mathematics"
});
```

#### 2. Student Gets Personalized Suggestions

```typescript
// Get suggestions based on learning needs
const suggestions = await trpc.tutor.suggest.useQuery({
  supportNeeds: ["Calculus", "Linear Algebra"],
  preferredMeetingType: "online"
});
```

#### 3. Student Views Tutor Profile

```typescript
// Get detailed tutor information
const tutor = await trpc.tutor.getById.useQuery({
  id: "tutor-001"
});

// Get tutor's feedback
const feedback = await trpc.feedback.getByTutor.useQuery({
  tutorId: "tutor-001"
});
```

#### 4. Student Books a Session

```typescript
// Book a session
const session = await trpc.session.book.useMutation().mutateAsync({
  tutorId: "tutor-001",
  studentId: "student-001",
  date: "2025-12-20",
  time: "14:00",
  duration: 60,
  type: "online",
  topic: "Calculus Derivatives",
  notes: "Please prepare exercises"
});
```

#### 5. Student Views Their Sessions

```typescript
// Get all sessions for the student
const sessions = await trpc.session.getByStudent.useQuery({
  studentId: "student-001"
});
```

#### 6. Student Provides Feedback

```typescript
// Submit feedback for completed session
const feedback = await trpc.feedback.submit.useMutation().mutateAsync({
  sessionId: session.id,
  studentId: "student-001",
  tutorId: "tutor-001",
  rating: 5,
  comment: "Excellent session! Very helpful and clear explanations."
});
```

### React Component Example

```typescript
import { trpc } from "@/lib/trpc";
import { useState } from "react";

export function TutorSearch() {
  const [expertise, setExpertise] = useState("");
  
  // Query tutors by expertise
  const { data: tutors = [], isLoading } = trpc.tutor.search.useQuery({
    expertise: expertise || undefined
  });

  return (
    <div>
      <input
        value={expertise}
        onChange={(e) => setExpertise(e.target.value)}
        placeholder="Search expertise..."
      />
      
      {isLoading && <p>Loading...</p>}
      
      {tutors.map(tutor => (
        <div key={tutor.id}>
          <h3>{tutor.name}</h3>
          <p>Rating: {tutor.rating}/5</p>
          <p>Expertise: {tutor.expertise.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
```

---

## Rate Limiting

Currently, there is no rate limiting. In production, implement rate limiting to prevent abuse.

## Pagination

Currently, all endpoints return full lists. For large datasets, implement pagination:

```typescript
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
```

## Caching

tRPC automatically caches query results. To invalidate cache:

```typescript
const utils = trpc.useUtils();
await utils.tutor.list.invalidate();
```

---

**API Version**: 1.0.0  
**Last Updated**: November 2025
