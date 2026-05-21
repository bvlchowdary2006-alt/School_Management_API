# School Management API

A simple **Node.js** and **Express** based REST API for managing school data, backed by **MySQL**. It provides endpoints to create, read, update, and delete school records.

## Features
- CRUD operations for schools
- Input validation with `express-validator`
- Secure HTTP headers via `helmet`
- CORS support
- Environment configuration using `dotenv`

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- MySQL database
- `git` and `GitHub CLI (gh)` installed

### Installation
```bash
# Clone the repository (once it's pushed to GitHub)
# git clone <repo-url>
# cd School_Management_API

npm install
```

### Configuration
Create a `.env` file in the project root with the following variables:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_db
PORT=3000
```

### Database Setup
```bash
# Ensure MySQL is running and the database exists
mysql -h $DB_HOST -u $DB_USER -p$DB_PASSWORD < schema.sql
```

### Running the API
```bash
# Development mode with hot-reloading
npm run dev

# Production mode
npm start
```

The API will be available at `http://localhost:3000`.

## API Endpoints
- `GET /api/schools` – List all schools
- `GET /api/schools/:id` – Get a school by ID
- `POST /api/schools` – Create a new school
- `PUT /api/schools/:id` – Update a school
- `DELETE /api/schools/:id` – Delete a school

## Scripts
- `npm start` – Start the server
- `npm run dev` – Start the server with nodemon for development
- `npm run setup-db` – Populate the MySQL schema from `schema.sql`

## License
MIT
