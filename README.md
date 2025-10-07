# Book Tracker API

API that keeps track of books read by a user.

## Prerequisites

- Docker and Docker Compose
- Node.js 22+ (for local development)

## Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd books-tracker
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start with Docker Compose**
   ```bash
   npm run docker:up
   ```

4. **Access the application**
    - API: http://localhost:3000
    - Swagger Documentation: http://localhost:3000/api

## Development

### Local Development
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start dependencies only**
   ```bash
   docker-compose up mongo -d
   ```

3. **Start in development mode**
   ```bash
   npm run start:dev
   ```

### With Docker
1. **Build and start all services**
   ```bash
   npm run docker:up
   ```
2. **View logs**
   ```bash
   npm run docker:logs
   ```

3. **Stop services**
   ```bash
   npm run docker:down
   ```

