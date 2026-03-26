const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;
const distDir = path.join(__dirname, 'dist');

// Middleware
app.use(cors());
app.use(express.json());

if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
}

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// ============ PORTFOLIO DATA ============
const portfolioData = {
  name: 'Roshini K',
  title: 'AIML 3rd Year Student',
  education: {
    degree: 'B.E. Computer Science & Engineering',
    specialization: 'AI & Machine Learning',
    college: 'K.S. Rangasamy College of Technology, Tiruchengode',
    years: '2023 – 2027 (Expected)',
    cgpa: '7.6 / 10',
    highSchool: 'Government Girls Higher Secondary School, Namakkal',
    highSchoolYear: 'March 2023'
  },
  about: 'Motivated and adaptable Computer Science student specializing in AI & Machine Learning. Passionate about building innovative solutions using deep learning, computer vision, and intelligent systems. Strong problem-solving skills with a focus on real-world applications.',
  email: 'roshinik@example.com',
  phone: '+91 9876 543 210',
  github: 'https://github.com/roshinik',
  linkedin: 'https://linkedin.com/in/roshinik',
  stats: {
    projects: 3,
    certifications: 5,
    skills: 7,
    dedication: 100
  },
  skills: {
    programming: ['Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript'],
    aiml: ['Machine Learning Algorithms', 'Deep Learning', 'Computer Vision', 'Neural Networks', 'Image Processing'],
    communication: ['English', 'Tamil', 'Adaptability', 'Team Collaboration', 'Leadership'],
    editing: ['Photo Editing', 'Video Editing', 'MS Office', 'Document Design']
  },
  projects: [
    {
      id: 1,
      title: 'Luminest – AI-Powered Home Planning Platform',
      description: 'Smart home design web application where users upload room images to get AI-based suggestions for color schemes, furniture arrangements, and lighting optimization. Integrated budget management and nearby shop finder using Google Maps API.',
      tags: ['HTML', 'CSS', 'JavaScript', 'REST API', 'Google Maps']
    },
    {
      id: 2,
      title: 'RetinaAIGuard: AR-Powered Diabetic Retinopathy Detection',
      description: 'AI-based system to detect diabetic retinopathy using advanced image processing. Applied edge detection algorithms and deep learning for identifying retinal abnormalities. Enabled AR-based visualization for enhanced diagnosis understanding.',
      tags: ['Deep Learning', 'Computer Vision', 'Image Processing', 'AR', 'Python']
    },
    {
      id: 3,
      title: 'Safeguard AI – Vision-Based Harassment Detection',
      description: 'Vision-based harassment detection system using AI and computer vision. Implemented real-time monitoring algorithms to enhance public safety. Designed for deployment in surveillance systems and public spaces.',
      tags: ['AI/ML', 'Computer Vision', 'Real-time', 'Python', 'Public Safety']
    }
  ],
  certifications: [
    { title: 'Google Cloud Generative AI Virtual Internship', issuer: 'AICTE & Eduskills' },
    { title: 'Infosys - Java Certification', issuer: 'Infosys' },
    { title: 'Infosys - Python Certification', issuer: 'Infosys' },
    { title: 'MATLAB Certification', issuer: 'MathWorks' },
    { title: 'Oracle AI Foundations Associate', issuer: 'Oracle' },
    { title: 'Oracle DevOps Professional', issuer: 'Oracle' },
    { title: 'Hope\'s Tapestry - Published Contribution', issuer: 'Publication' },
    { title: 'ICT Hackathon 2025', issuer: 'Hackathon' },
    { title: 'Srinivasa Ramanujan Mathematical Competition', issuer: 'ISTE' }
  ]
};

// ============ HELPER FUNCTIONS ============
function readContacts() {
  const contactsFile = path.join(dataDir, 'contacts.json');
  if (!fs.existsSync(contactsFile)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
  } catch (error) {
    return [];
  }
}

function writeContacts(contacts) {
  const contactsFile = path.join(dataDir, 'contacts.json');
  fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));
}

// ============ ENDPOINTS ============

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Get portfolio data
app.get('/api/portfolio', (req, res) => {
  res.json(portfolioData);
});

// Get all contacts
app.get('/api/contacts', (req, res) => {
  try {
    const contacts = readContacts();
    res.json({ count: contacts.length, contacts });
  } catch (error) {
    console.error('Error reading contacts:', error);
    res.status(500).json({ error: 'Failed to retrieve contacts' });
  }
});

// Submit contact form
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Email validation (basic)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Create contact object
    const contact = {
      id: Date.now(),
      name: String(name).trim(),
      email: String(email).trim(),
      subject: String(subject).trim(),
      message: String(message).trim(),
      timestamp: new Date().toISOString(),
      status: 'new'
    };

    // Read and update contacts
    const contacts = readContacts();
    contacts.push(contact);
    writeContacts(contacts);

    console.log(`✓ New contact: ${name} (${email})`);

    res.status(201).json({
      success: true,
      message: 'Contact submitted successfully',
      id: contact.id
    });
  } catch (error) {
    console.error('Error processing contact:', error);
    res.status(500).json({ error: 'Failed to process contact' });
  }
});

// Get live stats
app.get('/api/stats', (req, res) => {
  try {
    const contacts = readContacts();
    res.json({
      projects: portfolioData.projects.length,
      certifications: portfolioData.certifications.length,
      skills: Object.values(portfolioData.skills).reduce((acc, arr) => acc + arr.length, 0),
      messagesReceived: contacts.length,
      dedication: portfolioData.stats.dedication
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve stats' });
  }
});

// Get education info
app.get('/api/education', (req, res) => {
  res.json(portfolioData.education);
});

// 404 handler
app.use((req, res) => {
  if (req.method === 'GET' && !req.path.startsWith('/api') && fs.existsSync(distDir)) {
    return res.sendFile(path.join(distDir, 'index.html'));
  }
  res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🚀 Portfolio Backend Server Running   ║
║  💻 http://localhost:${PORT}              ║
║  📝 Contact API: POST /api/contact     ║
║  📊 Stats API: GET /api/stats          ║
║  👩‍🎓 Portfolio: GET /api/portfolio       ║
╚════════════════════════════════════════╝
  `);
});
