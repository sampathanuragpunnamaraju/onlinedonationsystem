@echo off
echo Installing frontend dependencies...

:: Install core dependencies
npm install @types/node @types/react @types/react-dom @types/react-router-dom

:: Install UI and styling
npm install tailwindcss postcss autoprefixer @headlessui/react @heroicons/react

:: Install data visualization
npm install recharts @nivo/core @nivo/line @nivo/bar @nivo/calendar @nivo/pie

:: Install form handling and state management
npm install @tanstack/react-query axios react-hook-form @hookform/resolvers zod

echo Installation complete!
pause
