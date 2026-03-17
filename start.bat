@echo off

:: Open frontend
start cmd /k "cd frontend && npm run dev"

:: Open backend
start cmd /k "cd backend && uvicorn app.main:app --reload"

echo Frontend and backend started