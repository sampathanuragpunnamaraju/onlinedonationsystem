@echo off
echo Cleaning up node_modules...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del package-lock.json
if exist .svelte-kit rmdir /s /q .svelte-kit
if exist .vite rmdir /s /q .vite

echo Installing dependencies...
call npm install --legacy-peer-deps

echo Done! You can now start the development server with: npm run dev
