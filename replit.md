# JEE/NEET Practice & Rank Estimation Platform

## Overview

This is an educational web application designed to help JEE and NEET aspirants practice exam questions and track their preparation progress. Students can input topics they've studied, receive AI-generated practice questions, submit their answers, and get instant scoring with estimated rank predictions. The platform emphasizes clarity, focus, and motivational feedback to keep students engaged while providing realistic performance assessments.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Core Libraries:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- React Query (TanStack Query) for server state management and data fetching

**UI System:**
- Shadcn/ui component library with Radix UI primitives for accessible, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Material Design principles for consistent information hierarchy
- Inter font family for headings and body text, JetBrains Mono for code/formula rendering
- Custom theme system supporting light and dark modes with CSS variables
- Design guidelines focused on educational clarity with motivation elements (Khan Academy + Unacademy inspired)

**State Management:**
- React Query handles all server state (practice sessions, stats, questions)
- LocalStorage for temporary quiz state persistence during active sessions
- Context API for theme provider

**Key Pages:**
- Landing page with hero section, features, and call-to-action
- Dashboard for practice session initiation and history viewing
- Quiz page for interactive question answering
- Profile page for user statistics and achievements

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API endpoints
- Custom Vite middleware integration for development with HMR
- RESTful API design with `/api/*` prefix

**API Endpoints:**
- `POST /api/quiz/generate` - Generates questions based on topic
- `POST /api/quiz/submit` - Submits answers and calculates scores
- `GET /api/practice/stats` - Retrieves user statistics
- `GET /api/practice/history` - Fetches practice session history

**Data Layer:**
- Drizzle ORM for type-safe database queries
- In-memory storage implementation for development (MemStorage class)
- Database schema ready for PostgreSQL with Neon serverless adapter
- Zod schemas for runtime validation of request/response data

**Business Logic:**
- Question bank with categorized questions (Physics Thermodynamics sample included)
- Rank calculation algorithm mapping scores to estimated rank ranges
- Session tracking with detailed metrics (correct, incorrect, skipped answers)

### Data Storage

**Database Schema (PostgreSQL via Drizzle):**

1. **Users Table:**
   - id (UUID primary key)
   - username (unique)
   - password

2. **Questions Table:**
   - id (UUID primary key)
   - topic, subject
   - question text
   - options array
   - correctAnswer
   - difficulty level

3. **Practice Sessions Table:**
   - id (UUID primary key)
   - topic
   - score, totalQuestions
   - correct, incorrect, skipped counts
   - estimatedRankRange
   - completedAt timestamp

**Storage Pattern:**
- IStorage interface abstracts storage operations
- MemStorage provides in-memory implementation for development
- Database connection configured via DATABASE_URL environment variable
- Migrations directory structure prepared for schema versioning

### External Dependencies

**UI Component Libraries:**
- Radix UI (@radix-ui/*) - Comprehensive set of unstyled, accessible UI primitives
- Embla Carousel - Touch-enabled carousel component
- cmdk - Command menu component
- Lucide React - Icon library

**Data & Validation:**
- Zod - Runtime type validation and schema declaration
- date-fns - Date manipulation and formatting

**Database:**
- @neondatabase/serverless - PostgreSQL adapter for serverless environments
- drizzle-orm - Type-safe ORM
- drizzle-kit - Database migration tool

**Development Tools:**
- Replit-specific plugins for development environment integration
- TypeScript for type checking
- ESBuild for production bundling

**Styling:**
- Tailwind CSS with custom configuration
- class-variance-authority - Utility for managing component variants
- clsx & tailwind-merge - Class name merging utilities

**Notable Design Decisions:**
- Questions are served without correct answers to client; validation happens server-side
- Rank estimation uses a predefined mapping table normalized to 40-question scale
- Quiz state persists in localStorage during active sessions to prevent data loss on refresh
- Component examples directory for isolated component development and testing