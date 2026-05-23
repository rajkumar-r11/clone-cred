@echo off
cd /d "%~dp0"
echo Starting CRED clone dev server...
echo.
if not exist "node_modules\" (
  echo Installing dependencies...
  call npm install
)
call npm run dev
pause
