# System Design Interview Preparation App

## Overview

This is a full-stack system design interview preparation application built with React, TypeScript, Express, and PostgreSQL. The app provides an interactive canvas-based environment where users can practice system design problems by drawing architecture diagrams using pre-built components. Users can select from various system design questions, track their session time, and save their work for future reference.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query (React Query) for server state and standard React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Canvas Implementation**: HTML5 Canvas with custom drawing utilities and drag-and-drop component system

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints for questions, sessions, and canvas components
- **Request Handling**: JSON middleware with comprehensive error handling and logging
- **Development**: Vite integration for hot module replacement in development

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Design**: Normalized tables for questions, sessions, and canvas components with foreign key relationships
- **Development Storage**: In-memory storage implementation for development/testing
- **Data Types**: JSONB fields for flexible storage of canvas data, requirements arrays, and component properties

### Component System Architecture
- **Component Templates**: Predefined system architecture components (databases, load balancers, CDNs, etc.) with consistent styling and properties
- **Canvas Management**: Custom canvas utilities for drawing operations, component positioning, and user interactions
- **Drag and Drop**: Native HTML5 drag and drop API for component library interaction

### Session Management
- **Session Tracking**: Timer-based session management with pause/resume functionality
- **Data Persistence**: Real-time saving of canvas state and component positions
- **History Management**: Session history with filtering and search capabilities

## External Dependencies

### Database and ORM
- **@neondatabase/serverless**: Serverless PostgreSQL driver for Neon database
- **drizzle-orm**: Type-safe ORM with schema validation
- **drizzle-kit**: Database migration and schema management tools

### UI Framework and Components
- **@radix-ui/***: Comprehensive collection of unstyled, accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx**: Conditional className utility

### Development and Build Tools
- **vite**: Fast build tool and development server
- **@vitejs/plugin-react**: React plugin for Vite
- **esbuild**: Fast JavaScript bundler for production builds
- **tsx**: TypeScript execution environment for Node.js

### Data Fetching and Forms
- **@tanstack/react-query**: Server state management and caching
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation and schema parsing

### Utilities and Helpers
- **date-fns**: Date manipulation and formatting
- **nanoid**: URL-safe unique ID generator
- **cmdk**: Command palette/search interface