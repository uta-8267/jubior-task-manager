# Junior Task Manager

A full-stack task management application built for a junior software engineer portfolio.

## Features

- User registration and login
- JWT authentication
- Create, view, update, and delete tasks
- Priority and status tracking
- Due dates
- Responsive dashboard UI
- FastAPI backend
- React frontend
- SQLAlchemy database layer
- SQLite for local development
- PostgreSQL + Docker Compose support

## Tech Stack

**Frontend:** React, Vite, CSS, Lucide Icons  
**Backend:** FastAPI, SQLAlchemy, Pydantic, JWT  
**Database:** SQLite locally, PostgreSQL with Docker  
**DevOps:** Docker, Docker Compose

## Project Structure

```text
junior-task-manager/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── main.py
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── .env.example
└── README.md
```

## Run Locally Without Docker

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Mac/Linux
# venv\Scripts\activate    # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend runs at:

```text
http://localhost:8000
```

API docs:

```text
http://localhost:8000/docs
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Run With Docker

```bash
docker compose up --build
```

Then open:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/tasks` | List user tasks |
| POST | `/api/tasks` | Create task |
| PUT | `/api/tasks/{task_id}` | Update task |
| DELETE | `/api/tasks/{task_id}` | Delete task |

## Portfolio Improvements To Add Later

- Team workspaces
- Task comments
- File uploads
- Email reminders
- Search and filters
- GitHub Actions CI/CD
- Unit tests with Pytest
- Deployment on Render, Railway, or AWS

## Resume Bullet Example

Built a full-stack task management platform using React, FastAPI, SQLAlchemy, JWT authentication, and PostgreSQL, with Dockerized deployment and complete CRUD functionality for authenticated users.
