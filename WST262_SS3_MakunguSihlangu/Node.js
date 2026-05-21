const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Testimonials data file path
const testimonialsPath = path.join(__dirname, 'data', 'testimonials.json');

// API Endpoints
app.get('/api/courses', (req, res) => {
    try {
        const coursesData = fs.readFileSync(path.join(__dirname, 'data', 'courses.json'));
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
            content
        };

        // Read existing testimonials
        let testimonials = [];
        if (fs.existsSync(testimonialsPath)) {
            const data = fs.readFileSync(testimonialsPath);
            testimonials = JSON.parse(data);
        }

        // Add new testimonial
        testimonials.push(newTestimonial);

        // Write back to file
        fs.writeFileSync(testimonialsPath, JSON.stringify(testimonials, null, 2));

        res.status(201).json({ message: 'Testimonial added successfully', testimonial: newTestimonial });
    } catch (error) {
        console.error('Error adding testimonial:', error);
        res.status(500).json({ error: 'Failed to add testimonial' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Node.js server running on http://localhost:${PORT}`);
});