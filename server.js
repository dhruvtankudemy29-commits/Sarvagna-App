const app = require("./public/src/app");
const cors = require('cors');

// CORS configuration - must be before routes
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

const PORT = process.env.PORT || 5000;

// Import all routes
const bloodGroupRoutes = require('./public/src/routes/blood_groupRoutes');
const countryRoutes = require('./public/src/routes/countryRoutes');
const prasangRoutes = require('./public/src/routes/prasangRoutes');
const talimBatchRoutes = require('./public/src/routes/TalimBatchRoutes');
const sevakRoutes = require('./public/src/routes/SevakRoutes');
const gradeRoutes = require('./public/src/routes/GradeRoutes');

// Register all routes
app.use('/api/blood-group', bloodGroupRoutes);
app.use('/api/country', countryRoutes);
app.use('/api/prasang', prasangRoutes);
app.use('/api/talim-batch', talimBatchRoutes);
app.use('/api/sevak', sevakRoutes);
app.use('/api/grade', gradeRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});