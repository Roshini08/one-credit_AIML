# Roshini K Portfolio - Documentation

## 1. Project Overview
This is a personal portfolio website built with React and TypeScript on the frontend, and Node.js with Express on the backend.

The site showcases:
- Career objective
- Education
- Projects
- Skills
- Certifications
- Contact form with backend storage

## 2. Tech Stack
### Frontend
- React
- TypeScript
- Vite
- CSS

### Backend
- Node.js
- Express
- CORS
- File-based JSON storage

## 3. Folder Structure

```text
port/
  data/
    contacts.json
  dist/
  src/
    App.tsx
    main.tsx
    styles.css
    vite-env.d.ts
  index.html
  server.js
  vite.config.js
  tsconfig.json
  package.json
  SITE_DOCUMENTATION.md
```

## 4. Prerequisites
Install before running:
- Node.js (v18+ recommended)
- npm (comes with Node.js)

## 5. Installation
From the project root folder:

```bash
npm install
```

## 6. How to Run
### Option A: Run frontend and backend separately
Terminal 1:

```bash
npm run server
```

Terminal 2:

```bash
npm run dev
```

Open in browser:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

### Option B: Run both together

```bash
npm run dev:all
```

Then open:
- http://localhost:5173

## 7. Production Build
Create production build:

```bash
npm run build
```

Serve production build using backend:

```bash
npm start
```

Open:
- http://localhost:3001

## 8. Available Scripts
- `npm run dev` - Start Vite frontend dev server
- `npm run server` - Start backend server
- `npm run dev:all` - Start frontend and backend together
- `npm run build` - Build frontend for production
- `npm run start` - Run backend (serves `dist` when available)
- `npm run typecheck` - Run TypeScript checks

## 9. API Endpoints
Base URL: `http://localhost:3001/api`

- `GET /health` - Server health status
- `GET /portfolio` - Portfolio data
- `GET /education` - Education details
- `GET /stats` - Live site stats
- `GET /contacts` - All submitted contacts
- `POST /contact` - Submit contact form

### POST /contact payload

```json
{
  "name": "Your Name",
  "email": "you@example.com",
  "subject": "Subject",
  "message": "Message text"
}
```

## 10. Data Storage
Contact form submissions are saved in:
- `data/contacts.json`

If this file does not exist, it is created automatically by the backend.

## 11. Configuration
### Frontend proxy
Vite proxy is configured in `vite.config.js`:
- `/api` -> `http://localhost:3001`

### Port settings
- Frontend dev server: `5173` (strict)
- Backend server: `3001`

## 12. Common Troubleshooting
### Blank page issue
1. Ensure frontend is running:
   - `npm run dev`
2. Open the correct URL:
   - `http://localhost:5173`
3. Do not open `index.html` directly from file explorer.
4. Hard refresh browser:
   - `Ctrl + Shift + R`

### Port already in use
If `5173` is occupied, stop the existing process or change the port in `vite.config.js`.

### API not responding
1. Confirm backend is running:
   - `npm run server`
2. Check:
   - `http://localhost:3001/api/health`

## 13. Feature Summary
- Responsive single-page portfolio
- Animated sections and counters
- Dynamic role typing effect
- Contact form connected to backend
- Type-safe frontend code with TypeScript

## 14. Future Improvements
- Add admin login for contact submissions
- Add project image gallery
- Add downloadable resume button
- Deploy frontend and backend to cloud

## 15. Author
Roshini K
- AIML 3rd Year Student
- B.E. Computer Science and Engineering (AI & ML)
