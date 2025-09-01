@echo off
echo Starting both Backend and Frontend servers...
echo.

echo Starting Backend server on port 5000...
start "Backend" cmd /k "cd backend && npm run dev"

echo Starting Frontend server on port 5173...
start "Frontend" cmd /k "cd forntend_new && npm run dev"

echo.
echo Both servers are starting in separate windows...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:5173
echo.
pause
