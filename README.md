# Store Rating Platform

Full Stack Intern Coding Challenge project.

## Tech Stack

- React.js
- Node.js
- Express.js
- MySQL
- Prisma ORM
- JWT Authentication
- Tailwind CSS

## Features

- Single login system
- Role based access
- Admin dashboard
- User management
- Store management
- Store ratings
- Search, filter, sorting, pagination
- Password update

## Setup

### Backend

cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev

### Frontend

cd frontend
npm install
npm run dev

## Environment Variables

Create backend/.env:

PORT=5000
DATABASE_URL="mysql://USER:PASSWORD@localhost:3307/store_rating_platform"
JWT_SECRET="your_jwt_secret"

## Roles

- ADMIN
- NORMAL_USER
- STORE_OWNER
