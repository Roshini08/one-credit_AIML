# Roshini K - AI/ML Portfolio

An innovative, modern portfolio website showcasing AI & Machine Learning projects, skills, education, and certifications.

## 🚀 Features

- **Modern Dark Theme** with gradient animations and glassmorphism
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Interactive UI** - Smooth animations, typing effects, revealing sections
- **Live Contact Form** - Submit messages directly to the backend
- **Backend API** - Express.js server with full REST API support
- **Real-time Stats** - Animated counters for projects, certifications, and skills
- **Project Showcase** - Detailed cards for all major projects
- **Education Timeline** - Clean display of academic journey
- **Certification Display** - All certifications and achievements organized
- **Social Links** - Links to LinkedIn, GitHub, and email

## 📋 Contents

- **Luminest** – AI-Powered Home Planning Platform
- **RetinaAIGuard** – AR-Powered Diabetic Retinopathy Detection
- **Safeguard AI** – Vision-Based Harassment Detection System

## 🛠️ Tech Stack

**Frontend:**
- HTML5
- CSS3 (Modern CSS with animations, gradients, glassmorphism)
- Vanilla JavaScript (ES6+)
- Font Awesome Icons
- Google Fonts (Space Grotesk, Manrope)

**Backend:**
- Node.js
- Express.js
- CORS middleware
- File-based data persistence (JSON)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Setup Steps

1. **Navigate to project directory:**
   ```bash
   cd port
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the backend server:**
   ```bash
   npm start
   ```
   Or directly run:
   ```bash
   node server.js
   ```

   The server will start on `http://localhost:3001`

4. **Open in browser:**
   - Open `index.html` in your browser, or serve it with a local server
   - For best experience, use a local HTTP server:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js (http-server package)
     npx http-server
     ```

## 🌐 API Endpoints

### Base URL
```
http://localhost:3001/api
```

### Available Routes

#### 1. **Health Check**
```
GET /health
```
Response: `{ status: 'Server is running', timestamp: '...' }`

#### 2. **Get Portfolio Data**
```
GET /portfolio
```
Returns complete portfolio information including education, projects, skills, and certifications.

#### 3. **Get Statistics**
```
GET /stats
```
Returns real-time stats including projects count, certifications, skills count, and messages received.

#### 4. **Get Education Info**
```
GET /education
```
Returns detailed education information.

#### 5. **Get All Contacts**
```
GET /contacts
```
Returns all submitted contact messages (for admin viewing).

#### 6. **Submit Contact Form**
```
POST /contact
```
**Request Body:**
```json
{
  "name": "Your Name",
  "email": "your.email@example.com",
  "subject": "Subject Line",
  "message": "Your message here"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "Contact submitted successfully",
  "id": 1234567890
}
```

**Response (Error - 400):**
```json
{
  "error": "All fields are required" | "Invalid email format"
}
```

## 📁 File Structure

```
port/
├── index.html          # Main portfolio page
├── color.css           # Complete styling with animations
├── script.js           # Frontend JavaScript (interactivity)
├── server.js           # Express backend server
├── package.json        # Project dependencies
├── data/
│   └── contacts.json   # Stored contact messages (auto-created)
└── README.md           # This file
```

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: #00d4ff → #ff006e → #8338ec
- **Background**: Dark gradient with animated orbs
- **Text**: Light with subtle muted colors
- **Accent**: Cyan (#00d4ff), Pink (#ff006e), Purple (#8338ec)

### Animations
- Floating background orbs with smooth motion
- Section reveal animations on scroll
- Typed text effect with multiple roles
- Animated counters (stats)
- Hover effects on buttons and cards
- Gradient shifts on hero title
- Smooth transitions throughout

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## ⚙️ Configuration

### Contact Email
Update email in `index.html` line for mailto link and in `server.js` for contact responses.

### Social Links
Update LinkedIn and GitHub URLs in both HTML and server.js:
- LinkedIn: `https://linkedin.com/in/roshinik`
- GitHub: `https://github.com/roshinik`

### Certifications
Edit certifications in `server.js` portfolioData.certifications array.

### Projects
Add or modify projects in `server.js` portfolioData.projects array.

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔒 Security Notes

- No authentication implemented (suitable for portfolio)
- Contact form validates email format
- Server sanitizes and trims input
- CORS enabled for cross-origin requests
- Data stored locally in JSON files

## 🚀 Deployment

### Option 1: Firebase Hosting
1. Install Firebase tools: `npm install -g firebase-tools`
2. Initialize: `firebase init`
3. Deploy: `firebase deploy`

### Option 2: Vercel
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Option 3: Heroku
1. Create `Procfile`: `web: node server.js`
2. Deploy: `git push heroku main`

### Option 4: Local Server
Keep running Node server and serve HTML through http-server or similar.

## 📊 Stats

- **Projects**: 3 major projects
- **Certifications**: 5+ professional certifications
- **Skills**: 7+ technical skills
- **Experience**: AIML Student, 3rd Year

## 📞 Contact

- **Email**: roshinik@example.com
- **Phone**: +91 9876 543 210
- **LinkedIn**: https://linkedin.com/in/roshinik
- **GitHub**: https://github.com/roshinik

## 📝 Education

- **Degree**: B.E. Computer Science & Engineering (AI & ML)
- **College**: K.S. Rangasamy College of Technology, Tiruchengode
- **CGPA**: 7.6 / 10
- **Status**: 3rd Year (2023-2027)

## 🏆 Key Competencies

- Machine Learning & Deep Learning
- Computer Vision & Image Processing
- AR Technology Integration
- Web Development (Full Stack)
- Problem Solving & Innovation
- Team Collaboration & Leadership

## 🔧 Troubleshooting

### Server not starting?
- Check if port 3001 is already in use: `netstat -ano | findstr :3001`
- Try a different port in `server.js`

### Contact form not working?
- Ensure backend server is running on port 3001
- Check browser console for errors (F12)
- Verify CORS is enabled

### Styling not loading?
- Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser cache
- Ensure all CSS is linked correctly in HTML head

## 📄 License

Personal portfolio - All rights reserved to Roshini K.

## 🙏 Credits

- Fonts: Google Fonts
- Icons: Font Awesome
- Design: Modern CSS with custom animations
- Backend: Express.js

---

**Last Updated**: March 2026
**Portfolio Version**: 2.0 (Innovative UI with Backend API)
