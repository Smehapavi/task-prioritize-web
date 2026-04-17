# Smart Task Prioritizer

A minimal full-stack app with React frontend and Spring Boot backend.

## Backend

### Run
1. Open terminal in `backend`
2. Run `mvn clean spring-boot:run`

The backend will start on `http://localhost:8080`.

### API Endpoints
- `POST /tasks` → create a task with auto-calculated priority
- `GET /tasks` → list tasks sorted by priority
- `DELETE /tasks/{id}` → remove task by id

### Task model
- `id`: auto-generated
- `title`: String
- `deadline`: LocalDate (yyyy-MM-dd)
- `importance`: int 1–5
- `estimatedTime`: int hours
- `priority`: HIGH | MEDIUM | LOW

## Frontend

### Run
1. Open terminal in `frontend`
2. Run `npm install`
3. Run `npm start`

The frontend runs on `http://localhost:3000`.

## Notes
- The backend uses in-memory storage via `ArrayList`.
- Priority is computed in the backend using:
  - `priorityScore = (importance * 2) + (deadline within 2 days ? +5 : 0) - estimatedTime`
  - `score > 8` → HIGH
  - `score >= 5` → MEDIUM
  - else → LOW
- CORS is enabled for `http://localhost:3000`.
