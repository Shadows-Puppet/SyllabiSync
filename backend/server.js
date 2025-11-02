import express from 'express';
import cors from 'cors';
import multer from 'multer';
import parseInput from './parse.js'
import getEvents from './events.js'
import dotenv from 'dotenv'

dotenv.config({ path: './.env' })
const app = express();
const OLLAMA_URL = process.env.OLLAMA_URL
console.log(OLLAMA_URL)
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer to store files in memory
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB in bytes
  }
});

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running!' });
});

// File upload endpoint
app.post('/api/extract-events', (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
      }
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(500).json({ error: 'File upload failed' });
    }
    next();
  });
}, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    console.log('File received:', req.file.originalname);
    console.log('File size:', req.file.size, 'bytes');
    
    // req.file.buffer contains the file data in memory
    const fileBuffer = req.file.buffer;
    const text = await parseInput(fileBuffer)
    
    const events = await getEvents(text, OLLAMA_URL)
    console.log(events)
    
    // Mock data for now
    const mockEvents = [
      {
        id: 1,
        title: 'Midterm Exam',
        date: '2025-11-15',
        time: '10:00 AM',
        description: 'Chapters 1-5'
      },
      {
        id: 2,
        title: 'Assignment 1 Due',
        date: '2025-11-08',
        time: '11:59 PM',
        description: 'Submit via online portal'
      }
    ];

    res.json({ events: events});
    
    // File is automatically garbage collected after this

  } catch (error) {
    console.error('Error processing file:', error);
    res.status(500).json({ error: 'Failed to process file' });
  }
});

app.get('/exportGoogle', (req, res) =>{
  
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});