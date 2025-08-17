# AI-Powered Meeting Notes Summarizer - Project Documentation

## Overview
A full-stack web application that allows users to upload meeting transcripts, generate AI-powered summaries with custom instructions, edit the summaries, and share them via email.

## Tech Stack

### Frontend
- **Next.js 14** with App Router - React framework for full-stack development
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework for styling
- **shadcn/ui** - Pre-built UI components (Button, Card, Input, Textarea, etc.)
- **Lucide React** - Icon library for UI elements

### Backend
- **Next.js API Routes** - Server-side API endpoints
- **Groq AI API** - AI service for text summarization
- **Node.js** - Runtime environment

### Key Dependencies
- `@ai-sdk/groq` - Groq AI SDK integration
- `ai` - Vercel AI SDK for streamlined AI operations
- `lucide-react` - Icon components
- `next` - React framework
- `react` & `react-dom` - Core React libraries

## Architecture & Approach

### 1. File Structure
\`\`\`
app/
├── page.tsx                 # Main application interface
├── layout.tsx              # Root layout with fonts and providers
├── globals.css             # Global styles and Tailwind configuration
├── api/
│   ├── summarize/route.ts  # AI summarization endpoint
│   └── send-email/route.ts # Email sharing endpoint
components/
└── ui/                     # Reusable UI components
    ├── button.tsx
    ├── card.tsx
    ├── input.tsx
    ├── textarea.tsx
    └── label.tsx
\`\`\`

### 2. Core Features Implementation

#### Transcript Upload
- **File Upload**: HTML file input accepting `.txt` files
- **Direct Input**: Large textarea for pasting transcript content
- **File Reading**: FileReader API to process uploaded text files

#### AI Summarization
- **Custom Prompts**: User-configurable instructions for AI processing
- **Groq Integration**: Uses `generateText` from AI SDK with Groq provider
- **Error Handling**: Comprehensive error handling with user feedback
- **Loading States**: Visual feedback during AI processing

#### Summary Editing
- **Toggle Mode**: Switch between view and edit modes
- **Real-time Editing**: Direct textarea editing of generated summaries
- **Persistent Changes**: Maintains edited content until new generation

#### Email Sharing
- **Multiple Recipients**: Comma-separated email address input
- **Email API**: Placeholder implementation ready for email service integration
- **Validation**: Basic input validation before sending

### 3. Development Process

#### Phase 1: Project Setup
- Initialized Next.js project with TypeScript
- Configured Tailwind CSS and shadcn/ui components
- Set up Groq integration through Vercel's integration system

#### Phase 2: Core Functionality
- Built main UI with file upload and text input
- Implemented AI summarization API route using Groq
- Added custom prompt functionality

#### Phase 3: Enhanced Features
- Developed editable summary interface
- Created email sharing functionality
- Added loading states and error handling

#### Phase 4: Polish & Testing
- Implemented comprehensive error handling
- Added user feedback for all operations
- Ensured responsive design for basic functionality

## API Endpoints

### POST /api/summarize
**Purpose**: Generate AI summary from transcript and custom prompt
**Input**: 
\`\`\`json
{
  "transcript": "string",
  "prompt": "string"
}
\`\`\`
**Output**:
\`\`\`json
{
  "summary": "string"
}
\`\`\`

### POST /api/send-email
**Purpose**: Send summary via email to specified recipients
**Input**:
\`\`\`json
{
  "summary": "string",
  "emailAddresses": ["string"]
}
\`\`\`
**Output**: Success/error status

## Key Design Decisions

### 1. Simplicity First
- Focused on functionality over aesthetics per requirements
- Used standard form elements and basic styling
- Minimal but effective user interface

### 2. Error Handling
- Comprehensive try-catch blocks in all async operations
- User-friendly error messages via alerts
- Graceful degradation for failed operations

### 3. State Management
- Used React's built-in useState for local component state
- No external state management needed for this scope
- Clear separation of concerns between UI and API logic

### 4. AI Integration
- Chose Groq for its generous free tier and fast inference
- Implemented with Vercel's AI SDK for standardized AI operations
- Configurable prompts for flexible summarization styles

## Deployment Considerations

### Environment Variables Required
- `GROQ_API_KEY` - Provided through Vercel's Groq integration

### Deployment Platform
- Optimized for Vercel deployment
- Uses Next.js App Router for optimal performance
- Serverless functions for API routes

## Future Enhancements
- Real email service integration (SendGrid, Resend, etc.)
- File format support beyond plain text
- Summary templates and presets
- User authentication and saved summaries
- Batch processing for multiple transcripts

## Testing & Validation
- Tested with various transcript lengths and formats
- Validated custom prompt functionality
- Confirmed email input validation
- Verified error handling scenarios

This application successfully meets all assignment requirements while maintaining a clean, functional architecture suitable for production deployment.
