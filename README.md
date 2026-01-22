# Task Management Application

A secure REST API and responsive web frontend for task management built with Node.js, TypeScript, Express, Prisma, PostgreSQL, and Next.js.

## Project Links

- **Google Drive**: https://drive.google.com/file/d/1qOR5wLeYosZNkSNSeTMTQMNHVtx48qNz/view?usp=drive_link
- **GitHub Repository**: [Add your GitHub repository URL here]

## Features

### Backend
- JWT-based authentication with access and refresh tokens
- Password hashing with bcrypt
- Secure refresh token storage in database
- Task management with user ownership
- Pagination, filtering, and search for tasks
- Input validation and error handling
- Clean folder structure

### Frontend
- Login and registration pages
- Secure token storage and refresh logic
- Task dashboard with pagination, filtering, and search
- CRUD operations for tasks
- Responsive design with Tailwind CSS
- Toast notifications for user feedback

## Project Structure

```
task-management/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── frontend/
│   ├── app/
│   │   ├── dashboard/
│   │   ├── login/
│   │   ├── register/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Docker and Docker Compose
- npm or yarn

### Database Setup with Docker

1. Start the PostgreSQL database:
   ```bash
   docker-compose up -d
   ```

   This will start a PostgreSQL container with:
   - Database: `taskdb`
   - User: `postgres`
   - Password: `password`
   - Port: `5432`

2. To stop the database:
   ```bash
   docker-compose down
   ```

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   The `.env.example` is already configured for the Docker PostgreSQL setup.

4. Set up the database:
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The backend will be running on `http://localhost:3001`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables (optional):
   Create a `.env.local` file if you need to change the API URL:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be running on `http://localhost:3000`.

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user

### Tasks
- `GET /tasks` - Get user's tasks (with pagination, filtering, search)
- `POST /tasks` - Create a new task
- `GET /tasks/:id` - Get a specific task
- `PATCH /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task
- `PATCH /tasks/:id/toggle` - Toggle task completion status

## Usage

1. Start the database:
   ```bash
   docker-compose up -d
   ```

2. Start both backend and frontend servers as described above

3. Open `http://localhost:3000` in your browser

4. Register a new account or login

5. Start managing your tasks!

## Technologies Used

### Backend
- Node.js
- TypeScript
- Express.js
- Prisma ORM
- PostgreSQL
- bcrypt
- jsonwebtoken
- express-validator
- CORS

### Frontend
- Next.js 14 (App Router)
- TypeScript
- React Hook Form
- Axios
- Tailwind CSS
- React Hot Toast
- Lucide React (icons)