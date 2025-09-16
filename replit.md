# Overview

This is a full-stack web application built with React and Express that implements a Rialo blockchain knowledge quiz. The application features an interactive quiz interface with progress tracking, explanations, and scoring functionality. It uses a modern tech stack with TypeScript, Tailwind CSS, and shadcn/ui components for the frontend, and Express.js for the backend API.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript**: Modern component-based frontend using functional components and hooks
- **Vite**: Fast development server and build tool for optimal development experience
- **Wouter**: Lightweight client-side routing instead of React Router
- **TanStack Query**: Server state management for API calls and caching
- **shadcn/ui**: Pre-built accessible UI component library based on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens and dark theme support

## Backend Architecture
- **Express.js**: Minimal web framework with TypeScript support
- **ESM Modules**: Modern JavaScript module system throughout the application
- **Memory Storage**: Simple in-memory data storage for user management (extensible to database)
- **Middleware**: Request logging, JSON parsing, and error handling

## Database Design
- **Drizzle ORM**: Type-safe ORM with PostgreSQL dialect configured
- **Schema**: User table with UUID primary keys, username/password fields
- **Migrations**: Database schema versioning in `/migrations` directory

## Styling and UI
- **CSS Variables**: Design system using CSS custom properties for theming
- **Component System**: Modular UI components with consistent styling patterns
- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Dark Theme**: Built-in dark mode support with CSS variable switching

## Development Tooling
- **TypeScript**: Strict type checking across frontend, backend, and shared code
- **Path Aliases**: Simplified imports using @ prefixes for better code organization
- **Shared Types**: Common data structures in `/shared` directory for type safety
- **Hot Reload**: Development server with fast refresh capabilities

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend UI library with modern hooks and concurrent features
- **Express.js**: Backend web server framework
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Build tool and development server

## Database and ORM
- **Drizzle ORM**: Type-safe database toolkit and query builder
- **@neondatabase/serverless**: PostgreSQL database driver for Neon DB
- **Drizzle-Zod**: Schema validation integration

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives (@radix-ui/*)
- **shadcn/ui**: Pre-built component library
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe CSS class composition

## State Management and Data Fetching
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form state management with validation
- **Wouter**: Lightweight routing library

## Development Tools
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration

## Replit-specific Integrations
- **@replit/vite-plugin-cartographer**: Development tooling integration
- **@replit/vite-plugin-dev-banner**: Development environment indicators
- **@replit/vite-plugin-runtime-error-modal**: Enhanced error reporting