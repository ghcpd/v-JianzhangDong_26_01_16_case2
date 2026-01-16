@echo off
setlocal
cd /d %~dp0

if not exist node_modules (
  echo Installing dependencies for the first run...
  npm install
)

:: Use ^& to avoid the ampersand being parsed as a command separator
echo Launching Game Collection ^& Play Tracker at http://localhost:5173
start "" http://localhost:5173
npm run dev

endlocal
