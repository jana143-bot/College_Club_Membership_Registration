const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to serve static files (like CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse url-encoded body data (from HTML forms)
app.use(express.urlencoded({ extended: true }));

// GET endpoint to display the registration form
app.get('/', (req, res) => {
    res.render('index', { errors: null, data: {} });
});

// POST endpoint to handle form submission
app.post('/register', (req, res) => {
    const { fullName, email, department, year, club } = req.body;
    
    // Backend validation just in case
    const errors = [];
    if (!fullName || fullName.trim() === "") errors.push("Full Name is required.");
    if (!email || email.trim() === "") errors.push("Email is required.");
    if (!department || department.trim() === "") errors.push("Department is required.");
    if (!year) errors.push("Year of Study is required.");
    if (!club) errors.push("Club Selection is required.");

    if (errors.length > 0) {
        return res.render('index', { errors, data: req.body });
    }

    // Render success view and pass user details dynamically
    res.render('success', {
        member: {
            fullName: fullName.trim(),
            email: email.trim(),
            department: department.trim(),
            year: year,
            club: club
        }
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`==================================================`);
    console.log(`🚀 Server is successfully running!`);
    console.log(`🌐 Access local website at: http://localhost:${PORT}`);
    console.log(`==================================================`);
});
