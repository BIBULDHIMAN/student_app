# Student App

A simple Express REST API structured with a controller–service–module pattern.

## Project Structure

```text
src/
├── config/
│   └── env.js
├── middlewares/
│   └── error.middleware.js
├── modules/
│   └── student/
│       ├── student.controller.js
│       ├── student.routes.js
│       └── student.service.js
├── app.js
└── server.js
```

## Prerequisites

- Node.js (v18+ recommended)
- npm

## Getting Started

1. **Clone the repository**

   ```sh
   git clone https://github.com/BIBULDHIMAN/student_app.git
   cd student_app
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Set up environment variables**

   ```sh
   cp .env.example .env
   ```

   | Variable   | Default       | Description              |
   | ---------- | ------------- | ------------------------ |
   | `PORT`     | `3000`        | Port the server listens on |
   | `NODE_ENV` | `development` | Runtime environment      |

4. **Run the server**

   ```sh
   # Production
   npm start

   # Development (watch mode)
   npm run dev
   ```

## API Endpoints

- `GET /api/students` — Returns all students (`200 OK`)
- `GET /api/students/:id` — Returns a student by ID (`200 OK`, `400 Bad Request` for invalid ID, `404 Not Found` if missing)
