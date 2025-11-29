# Find/Suggest Tutor Module

A standalone, production-ready tutor discovery and session management system built with React, Express, and tRPC. This module enables students to search for tutors, receive personalized recommendations, book sessions, and provide feedback.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Testing](#testing)
- [API Endpoints](#api-endpoints)
- [Frontend Pages](#frontend-pages)
- [Hardcoded Data](#hardcoded-data)
- [Integration Guide](#integration-guide)
- [Troubleshooting](#troubleshooting)

## Features

### Core Functionality

- **Tutor Discovery**: Browse all tutors with filtering by expertise and meeting type
- **Smart Suggestions**: AI-like matching algorithm that recommends tutors based on student learning needs
- **Detailed Profiles**: View comprehensive tutor information including expertise, availability, ratings, and reviews
- **Session Booking**: Schedule tutoring sessions with flexible date/time selection
- **Session Management**: View, manage, and cancel booked sessions
- **Feedback System**: Rate and review tutoring sessions with 5-star ratings and comments
- **Responsive Design**: Fully responsive UI for desktop, tablet, and mobile devices

### Technical Features

- Type-safe API with tRPC
- Real-time data validation with Zod
- Comprehensive test coverage (19 tests)
- Toast notifications for user feedback
- Loading states and error handling
- Hardcoded data (no database required)

## Tech Stack

### Backend
- **Express.js** - Web server framework
- **tRPC** - Type-safe API layer
- **Zod** - Schema validation
- **Vitest** - Unit testing framework

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Component library
- **Wouter** - Lightweight router
- **Sonner** - Toast notifications

### Development
- **TypeScript** - Type safety
- **Node.js** - Runtime environment
- **pnpm** - Package manager (recommended)

## Project Structure

```
tutor_support_system/
├── server/
│   ├── data.ts                 # Hardcoded tutor, student, session, feedback data
│   ├── routers.ts              # tRPC procedure definitions
│   ├── tutor.test.ts           # API endpoint tests
│   ├── auth.logout.test.ts     # Authentication tests
│   └── _core/                  # Framework internals (OAuth, context, etc.)
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx        # Landing page
│   │   │   ├── TutorBrowse.tsx # Search and filter tutors
│   │   │   ├── TutorProfile.tsx# Detailed tutor view with booking
│   │   │   ├── TutorSuggestion.tsx # Personalized recommendations
│   │   │   ├── MySessions.tsx  # Session management
│   │   │   ├── Feedback.tsx    # Feedback submission
│   │   │   └── NotFound.tsx    # 404 page
│   │   ├── components/         # Reusable UI components
│   │   ├── lib/trpc.ts         # tRPC client setup
│   │   ├── App.tsx             # Main router and layout
│   │   ├── main.tsx            # React entry point
│   │   └── index.css           # Global styles
│   ├── public/                 # Static assets
│   └── index.html              # HTML template
├── drizzle/
│   └── schema.ts               # Database schema (for future use)
├── shared/
│   └── const.ts                # Shared constants
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

## Installation

### Prerequisites

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **npm**, **yarn**, or **pnpm** (pnpm recommended)
- **Git** (optional, for version control)

### Step 1: Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd tutor_support_system

# Or extract the downloaded files
cd tutor_support_system
```

### Step 2: Install Dependencies

```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Verify Installation

```bash
# Check Node.js version
node --version  # Should be v18+

# Check package manager
pnpm --version  # or npm --version
```

## Running the Application

### Development Mode

Start both the frontend and backend development servers:

```bash
# Using pnpm
pnpm dev

# Using npm
npm run dev

# Using yarn
yarn dev
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3000/api/trpc

### Production Build

```bash
# Build the application
pnpm build

# Start the production server
pnpm start
```

### Development Server Features

- **Hot Module Replacement (HMR)**: Changes to React components reload instantly
- **Backend Auto-reload**: Changes to server code restart the server automatically
- **Type Checking**: TypeScript errors are displayed in the terminal and browser
- **API Validation**: Zod schemas validate all API inputs and outputs

## Testing

### Run All Tests

```bash
# Using pnpm
pnpm test

# Using npm
npm run test
```

### Test Coverage

The module includes 19 comprehensive tests covering:

- **Tutor API**
  - List all tutors
  - Search tutors by name and expertise
  - Get tutor by ID
  - Get personalized tutor suggestions
  - Filter suggestions by meeting type

- **Session API**
  - List all sessions
  - Get sessions by student
  - Get sessions by tutor
  - Book new sessions
  - Cancel sessions

- **Feedback API**
  - List all feedback
  - Get feedback by tutor
  - Submit new feedback
  - Validate rating range

- **Authentication**
  - Logout functionality

### Run Specific Tests

```bash
# Run only tutor tests
pnpm test server/tutor.test.ts

# Run with watch mode
pnpm test --watch

# Run with coverage
pnpm test --coverage
```

## API Endpoints

All endpoints are accessed through tRPC at `/api/trpc`. The API is fully type-safe with TypeScript.

### Tutor Endpoints

#### `tutor.list()`
Get all available tutors.

**Request:**
```typescript
const tutors = await trpc.tutor.list.useQuery();
```

**Response:**
```typescript
Tutor[]
```

#### `tutor.search()`
Search tutors by name or expertise.

**Request:**
```typescript
const results = await trpc.tutor.search.useQuery({
  query?: string;        // Search by name
  expertise?: string;    // Filter by expertise
});
```

**Response:**
```typescript
Tutor[]
```

**Example:**
```typescript
// Search for tutors teaching Mathematics
const math_tutors = await trpc.tutor.search.useQuery({
  expertise: "Mathematics"
});
```

#### `tutor.getById()`
Get detailed information about a specific tutor.

**Request:**
```typescript
const tutor = await trpc.tutor.getById.useQuery({
  id: string;
});
```

**Response:**
```typescript
Tutor | null
```

#### `tutor.suggest()`
Get personalized tutor suggestions based on student learning needs.

**Request:**
```typescript
const suggestions = await trpc.tutor.suggest.useQuery({
  supportNeeds: string[];           // Required: subjects needed
  preferredMeetingType?: "online" | "in-person";  // Optional filter
});
```

**Response:**
```typescript
Tutor[]  // Top 5 matching tutors, sorted by match score
```

**Example:**
```typescript
// Get suggestions for calculus and linear algebra
const tutors = await trpc.tutor.suggest.useQuery({
  supportNeeds: ["Calculus", "Linear Algebra"],
  preferredMeetingType: "online"
});
```

### Session Endpoints

#### `session.list()`
Get all sessions.

**Request:**
```typescript
const sessions = await trpc.session.list.useQuery();
```

#### `session.getByStudent()`
Get sessions for a specific student.

**Request:**
```typescript
const sessions = await trpc.session.getByStudent.useQuery({
  studentId: string;
});
```

#### `session.getByTutor()`
Get sessions for a specific tutor.

**Request:**
```typescript
const sessions = await trpc.session.getByTutor.useQuery({
  tutorId: string;
});
```

#### `session.book()`
Book a new tutoring session.

**Request:**
```typescript
const session = await trpc.session.book.useMutation().mutateAsync({
  tutorId: string;
  studentId: string;
  date: string;              // Format: YYYY-MM-DD
  time: string;              // Format: HH:MM
  duration: number;          // Minutes
  type: "online" | "in-person";
  topic: string;
  location?: string;         // Required if type is "in-person"
  notes?: string;
});
```

**Response:**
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
}
```

#### `session.cancel()`
Cancel a scheduled session.

**Request:**
```typescript
const cancelled = await trpc.session.cancel.useMutation().mutateAsync({
  sessionId: string;
});
```

**Response:**
```typescript
Session | null
```

### Feedback Endpoints

#### `feedback.list()`
Get all feedback.

**Request:**
```typescript
const feedbacks = await trpc.feedback.list.useQuery();
```

#### `feedback.getByTutor()`
Get feedback for a specific tutor.

**Request:**
```typescript
const feedbacks = await trpc.feedback.getByTutor.useQuery({
  tutorId: string;
});
```

#### `feedback.submit()`
Submit feedback for a completed session.

**Request:**
```typescript
const feedback = await trpc.feedback.submit.useMutation().mutateAsync({
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number;           // 1-5
  comment: string;
});
```

**Response:**
```typescript
{
  id: string;
  sessionId: string;
  studentId: string;
  tutorId: string;
  rating: number;
  comment: string;
  createdAt: string;        // ISO date
}
```

## Frontend Pages

### Home Page (`/`)

Landing page with feature overview and navigation.

**Features:**
- Hero section with call-to-action buttons
- Feature highlights ("How It Works")
- Statistics display
- Navigation to other pages

**Components:**
- Navigation header
- Hero section
- Feature cards
- Stats section
- CTA section
- Footer

### Tutor Browse Page (`/browse`)

Search and filter tutors by expertise and name.

**Features:**
- Search bar for tutor names and expertise
- Expertise filter buttons
- Tutor cards with ratings and reviews
- Quick access to profiles

**Query Parameters:**
- `query`: Search text (optional)
- `expertise`: Filter by expertise (optional)

### Tutor Profile Page (`/tutor/:id`)

Detailed tutor information with session booking.

**Features:**
- Complete tutor profile
- Expertise and availability display
- Student reviews and ratings
- Session booking modal
- Contact information

**URL Parameters:**
- `id`: Tutor ID (required)

### Tutor Suggestion Page (`/suggest`)

Get personalized tutor recommendations.

**Features:**
- Subject selection (18+ subjects)
- Meeting type preference
- Ranked suggestions with match scores
- Direct access to tutor profiles

**How It Works:**
1. Select subjects you need help with
2. Choose preferred meeting type (optional)
3. Click "Get Suggestions"
4. View ranked list of recommended tutors
5. Click "View Profile" to book a session

### My Sessions Page (`/my-sessions`)

View and manage booked sessions.

**Features:**
- Upcoming sessions with details
- Completed sessions
- Cancelled sessions
- Cancel session functionality
- Quick feedback submission

**Session Status:**
- **Scheduled**: Upcoming sessions (can cancel or provide feedback)
- **Completed**: Past sessions (can view/edit feedback)
- **Cancelled**: Cancelled sessions (archived)

### Feedback Page (`/feedback`)

Submit and view feedback for sessions.

**Features:**
- 5-star rating system
- Comment field
- Session details display
- Existing feedback view
- Feedback submission

**URL Parameters:**
- `sessionId`: Session ID (required for feedback submission)

## Hardcoded Data

The module uses hardcoded data stored in `server/data.ts`. This allows the module to work without a database.

### Tutors (6 total)

| ID | Name | Expertise | Rating | Experience |
|---|---|---|---|---|
| tutor-001 | Dr. Nguyễn Văn A | Mathematics, Calculus, Linear Algebra | 4.8 | 8 years |
| tutor-002 | Trần Thị B | Physics, Mechanics, Thermodynamics | 4.6 | 6 years |
| tutor-003 | Lê Văn C | Programming, Python, Data Structures | 4.9 | 5 years |
| tutor-004 | Phạm Thị D | Chemistry, Organic Chemistry | 4.7 | 7 years |
| tutor-005 | Đỗ Văn E | English, Technical Writing | 4.5 | 4 years |
| tutor-006 | Vũ Thị F | Database Design, SQL, System Design | 4.8 | 9 years |

### Students (3 total)

- **student-001**: Nguyễn Minh Tuấn (Needs: Calculus, Linear Algebra)
- **student-002**: Trần Hương Giang (Needs: Physics, Mechanics)
- **student-003**: Phạm Quốc Huy (Needs: Programming, Python, Data Structures)

### Sessions & Feedback

Sample sessions and feedback are included for testing.

### Replacing Hardcoded Data

To replace hardcoded data with database queries:

1. Update `server/routers.ts` to call database functions instead of using hardcoded arrays
2. Implement database schema in `drizzle/schema.ts`
3. Create database query helpers in `server/db.ts`
4. Run migrations with `pnpm db:push`

## Integration Guide

This module is designed to be easily integrated into a larger project.

### For Your Team

When integrating this module into the main project:

#### 1. Merge tRPC Routers

In your main `server/routers.ts`:

```typescript
import { appRouter as tutorRouter } from './routers'; // or specific routers

// Merge with your existing routers
export const appRouter = router({
  tutor: tutorRouter.tutor,
  session: tutorRouter.session,
  feedback: tutorRouter.feedback,
  // ... your other routers
});
```

#### 2. Add Routes to Navigation

In your main `client/src/App.tsx`:

```typescript
import TutorBrowse from "./pages/TutorBrowse";
import TutorProfile from "./pages/TutorProfile";
import TutorSuggestion from "./pages/TutorSuggestion";
import MySessions from "./pages/MySessions";
import Feedback from "./pages/Feedback";

function Router() {
  return (
    <Switch>
      {/* Your existing routes */}
      
      {/* Tutor module routes */}
      <Route path={"/browse"} component={TutorBrowse} />
      <Route path={"/tutor/:id"} component={TutorProfile} />
      <Route path={"/suggest"} component={TutorSuggestion} />
      <Route path={"/my-sessions"} component={MySessions} />
      <Route path={"/feedback"} component={Feedback} />
    </Switch>
  );
}
```

#### 3. Replace Hardcoded Data (Optional)

When you're ready to use a real database:

1. Define your database schema in `drizzle/schema.ts`
2. Update `server/routers.ts` to query the database
3. Remove or keep `server/data.ts` for reference

#### 4. Customize Styling

The module uses Tailwind CSS and can be customized:

- Update colors in `client/src/index.css`
- Modify component styling in individual page files
- Adjust spacing and typography to match your design system

### Module Independence

The module is completely self-contained and doesn't depend on:
- Specific database structure
- External authentication systems
- Other project modules

This makes it easy to develop, test, and integrate independently.

## Troubleshooting

### Port 3000 Already in Use

```bash
# On Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Installation Issues

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Or with npm
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors

The dev server will show TypeScript errors but still run. Check:
- Terminal output for error details
- Browser console for runtime errors
- VSCode problems panel

### Tests Failing

```bash
# Run tests with verbose output
pnpm test --reporter=verbose

# Run specific test file
pnpm test server/tutor.test.ts
```

### Hot Reload Not Working

```bash
# Restart the dev server
pnpm dev

# Or kill the process and restart
# See "Port 3000 Already in Use" section
```

### API Calls Returning Empty Data

Check:
- Browser network tab for API requests
- Browser console for errors
- Terminal for server-side errors
- Ensure hardcoded data is loaded correctly

## Development Workflow

### Adding a New Feature

1. **Backend**: Add endpoint in `server/routers.ts`
2. **Tests**: Add test in `server/tutor.test.ts`
3. **Frontend**: Create component in `client/src/pages/`
4. **Routes**: Add route in `client/src/App.tsx`
5. **Test**: Run `pnpm test` and verify in browser

### Code Style

- Use TypeScript for type safety
- Follow existing naming conventions
- Use Tailwind CSS for styling
- Keep components small and focused
- Write tests for new features

### Commit Messages

```
feat: Add new tutor filtering option
fix: Correct session booking validation
docs: Update API documentation
style: Format code with Prettier
test: Add tests for feedback system
```

## Performance Tips

- The suggestion algorithm is O(n) and efficient for up to 1000 tutors
- Frontend uses optimistic updates for better UX
- All API responses are cached by tRPC
- Images are lazy-loaded when needed

## Security Considerations

- All API inputs are validated with Zod
- Student IDs are currently hardcoded (use auth in production)
- Session data is not persisted (add database in production)
- No sensitive data is exposed in the frontend

## Next Steps

1. **Test the module** in your local environment
2. **Familiarize yourself** with the API endpoints
3. **Review the code** and understand the structure
4. **Plan integration** with your main project
5. **Customize styling** to match your design system
6. **Replace hardcoded data** with real database when ready

## Support & Questions

For questions about the module:
- Check the API documentation above
- Review the test files for usage examples
- Examine the component code for implementation details
- Check the browser console for runtime errors

## License

This module is part of the HCMUT Tutor Support System project.

---

**Module Version**: 1.0.0  
**Last Updated**: November 2025  
**Status**: Production Ready
