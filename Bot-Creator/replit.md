# RepBot - Discord Reputation Management System

## Overview

RepBot is a full-stack application combining a Discord bot with a web dashboard for managing user reputation metrics across Discord servers. The system tracks three reputation types: Notoriety, Heat, and Citizen Rep. The Discord bot handles reputation modifications through prefix-based commands, while the React frontend provides a modern dashboard for viewing leaderboards and searching user statistics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and UI effects
- **Build Tool**: Vite with custom path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ES modules)
- **API Design**: RESTful endpoints defined in shared/routes.ts with Zod validation
- **Discord Integration**: discord.js v14 with prefix-based commands ("-" prefix)

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: shared/schema.ts (reputations, guildConfigs tables)
- **Migrations**: Drizzle Kit with migrations output to ./migrations

### Shared Code
- **Location**: /shared directory contains schema and route definitions
- **Purpose**: Type-safe API contracts shared between frontend and backend

### Discord Bot Architecture
- **Location**: server/bot/
- **Commands**: Modular command files (notoriety, heat, rep, stats, leaderboard, config)
- **Events**: Message-based command handling with prefix detection
- **Permissions**: Role-based system using configurable role IDs (not Discord permissions)
- **Rate Limiting**: 5-second cooldown per user
- **Logging**: Embed-based action logging to configurable channels
- **Data Mirroring**: Reputation changes mirror to a main server for global leaderboards

## External Dependencies

### Database
- PostgreSQL (connection via DATABASE_URL environment variable)
- Drizzle ORM for queries and schema management

### Discord
- discord.js v14 for bot functionality
- Required environment variables:
  - DISCORD_TOKEN: Bot authentication token
  - DISCORD_PREFIX: Command prefix (default: "-")
  - MAIN_SERVER_ID: Central server for global data mirroring
  - POINT_MANAGER_ROLE_ID: Role for add/remove permissions
  - ADMIN_MANAGER_ROLE_ID: Role for set/reset permissions
  - LOG_CHANNEL_ID: Channel for action logging
  - LEADERBOARD_CHANNEL_ID: Channel for leaderboard display

### UI Components
- Radix UI primitives (dialog, popover, accordion, etc.)
- shadcn/ui component library with customized dark gaming theme
- Lucide React for icons

### Build & Development
- Vite for frontend bundling with HMR
- esbuild for server bundling (production builds)
- Replit-specific plugins for development (cartographer, dev-banner, error overlay)