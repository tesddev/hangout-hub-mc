# Hangout Hub (Messy Starting Point)

A mobile-friendly outdoor party game. This is an intentionally messy version of the codebase for demonstration / refactoring work.

## Known issues (as of this snapshot)
- Inconsistent error handling across API routes
- Magic numbers and strings scattered everywhere
- Some duplicated scoring / validation logic
- Mixed concerns in main.js
- Incomplete input validation in several places
- Cleanup logic is fragile
- Rate limiting is basic and not consistent
- Some dead code and commented-out sections
- Naming is inconsistent (camelCase / snake_case mix)

## Setup
1. npm install
2. Copy .env.example to .env.local and fill values
3. npm run dev
