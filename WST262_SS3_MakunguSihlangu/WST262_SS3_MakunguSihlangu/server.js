const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
}

// Initialize data files if they don't exist
const coursesPath = path.join(dataDir, 'courses.json');
const testimonialsPath = path.join(dataDir, 'testimonials.json');

// Initialize courses.json with default data if it doesn't exist
if (!fs.existsSync(coursesPath)) {
    const defaultCourses = [
        {
            "id": 1,
            "title": "Cyber Security",
            "image": "cybersecurity.jpg",
            "description": "Security Fundamentals, Risk Assessment and Risk Mitigation",
            "duration": "9 Months",
            "mode": "Instructor-led",
            "outline": [
                "Security Fundamentals",
                "Risk Assessment",
                "Encryption Techniques",
                "Network Security",
                "Ethical Hacking"
            ],
            "prerequisites": "Basic networking knowledge recommended"
        },
        {
            "id": 2,
            "title": "Software Development",
            "image": "software-development.jpg",
            "description": "Programming, system analysis, database design and SDLC",
            "duration": "3 Months",
            "mode": "Self-paced",
            "outline": [
                "Programming Fundamentals",
                "System Analysis",
                "Database Design",
                "SDLC Methodologies",
                "Version Control"
            ],
            "prerequisites": "No prior experience required"
        },
        {
            "id": 3,
            "title": "Database Systems",
            "image": "database-systems.jpg",
            "description": "Data Integrity, Data Modeling, Concurrency Modeling and SQL",
            "duration": "6 Months",
            "mode": "Instructor-led",
            "outline": [
                "Data Modeling",
                "SQL Programming",
                "Database Administration",
                "NoSQL Databases",
                "Data Warehousing"
            ],
            "prerequisites": "Basic computer skills required"
        }
    ];
    fs.writeFileSync(coursesPath, JSON.stringify(defaultCourses, null, 2));
}

// Initialize testimonials.json with default data if it doesn't exist
if (!fs.existsSync(testimonialsPath)) {
    const defaultTestimonials = [
        {
            "name": "Sarah Johnson",
            "role": "Software Developer",
            "content": "NEXTGEN IT transformed my career. The courses are comprehensive and taught by industry experts."
        },
        {
            "name": "Michael Chen",
            "role": "Cybersecurity Analyst",
            "content": "The hands-on projects gave me the practical skills I needed to land my dream job."
        },
        {
            "name": "David Wilson",
            "role": "Database Administrator",
            "content": "Flexible learning options allowed me to balance my studies with full-time work."
        }
    ];
    fs.writeFileSync(testimonialsPath, JSON.stringify(defaultTestimonials, null, 2));
}

// API Endpoints
app.get('/api/courses', (req, res) => {
    try {
        const coursesData = fs.readFileSync(coursesPath);
        const courses = JSON.parse(coursesData);
        res.json(courses);
    } catch (error) {
        console.error('Error reading courses data:', error);
        res.status(500).json({ error: 'Failed to load courses data' });
    }
});

app.get('/api/testimonials', (req, res) => {
    try {
        const testimonialsData = fs.readFileSync(testimonialsPath);
        const testimonials = JSON.parse(testimonialsData);
        res.json(testimonials);
    } catch (error) {
        console.error('Error reading testimonials data:', error);
        res.status(500).json({ error: 'Failed to load testimonials data' });
    }
});

app.post('/api/testimonials', (req, res) => {
    try {
        const { name, role, content } = req.body;
        
        if (!name || !role || !content) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const newTestimonial = {
            name,
            role,
            content,
            date: new Date().toISOString()
        };

        // Read existing testimonials
        const testimonialsData = fs.readFileSync(testimonialsPath);
        const testimonials = JSON.parse(testimonialsData);

        // Add new testimonial
        testimonials.push(newTestimonial);

        // Write back to file
        fs.writeFileSync(testimonialsPath, JSON.stringify(testimonials, null, 2));

        res.status(201).json({ 
            message: 'Testimonial added successfully', 
            testimonial: newTestimonial 
        });
    } catch (error) {
        console.error('Error adding testimonial:', error);
        res.status(500).json({ error: 'Failed to add testimonial' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Node.js server running on http://localhost:${PORT}`);
});