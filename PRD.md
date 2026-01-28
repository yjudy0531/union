# Union PRD

## Project Overview
Union is a study management web application that helps students organize subject-based learning materials and manage daily study tasks.  
The platform is extended with AI-powered summarization and problem-solving features.

## Tech Stack
- Frontend: Next.js (App Router), Tailwind CSS
- Backend: Supabase (Auth, PostgreSQL, Storage)
- AI: OpenAI API (text-based)

## Phase 1 – Foundation (MVP)

### Features
- Subject creation and listing
- Folder management (자료 / 예제)
- PDF upload, view, and delete
- Today To-Do management (CRUD)

### Functional Requirements
- Each subject belongs to a user
- Folders are created under subjects
- PDF files are stored using Supabase Storage
- To-Do items are filtered by today’s date
- Users can only access their own data

## Phase 2 – Core Logic (AI)

### Features
- Text-based AI summarization
- AI-powered problem solving

### Functional Requirements
- Users input text for summary
- OpenAI API generates summary response
- Users input problem text
- OpenAI API returns solution and explanation

## Out of Scope
- Calendar scheduling
- Community features
- Quiz generation
- Image-based AI input
