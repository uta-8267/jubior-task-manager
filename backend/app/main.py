from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.database import Base, engine
from app.models import User, Task
from app.api import auth, tasks

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Junior Task Manager API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def health_check():
    return {"status": "ok", "message": "Task Manager API is running"}

app.include_router(auth.router, prefix="/api")
app.include_router(tasks.router, prefix="/api")
