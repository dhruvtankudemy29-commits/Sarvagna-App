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
const stateRoutes = require('./public/src/routes/StateRoutes');
const districtRoutes = require('./public/src/routes/DistrictRoutes');
const talukaRoutes = require('./public/src/routes/TalukaRoutes');
const cityRoutes = require('./public/src/routes/CityRoutes');
const maritalStatusRoutes = require('./public/src/routes/Marital_statusRoutes');
const relationshipRoutes = require('./public/src/routes/RelationshipRoutes');
const employmentRoutes = require('./public/src/routes/EmploymentRoutes');
const roomRoutes = require('./public/src/routes/RoomRoutes');
const casteRoutes = require('./public/src/routes/casteRoutes');
const pinCodeRoutes = require('./public/src/routes/PincodeRoutes');
const categoryRoutes = require('./public/src/routes/CategoryRoutes');
const degreeRoutes = require('./public/src/routes/DegreeRoutes');
const specializationRoutes = require('./public/src/routes/SpecializationRoutes');
const talentRoutes = require('./public/src/routes/TalentRoutes');
const zoneRoutes = require('./public/src/routes/ZoneRoutes');

// Register all routes
app.use('/api/blood-group', bloodGroupRoutes);
app.use('/api/country', countryRoutes);
app.use('/api/prasang', prasangRoutes);
app.use('/api/talim-batch', talimBatchRoutes);
app.use('/api/sevak', sevakRoutes);
app.use('/api/grade', gradeRoutes);
app.use('/api/state', stateRoutes);
app.use('/api/district', districtRoutes);
app.use('/api/taluka', talukaRoutes);
app.use('/api/city', cityRoutes);
app.use('/api/marital-status', maritalStatusRoutes);
app.use('/api/relationship', relationshipRoutes);
app.use('/api/employment', employmentRoutes);
app.use('/api/room', roomRoutes);
app.use('/api/caste', casteRoutes);
app.use('/api/pincode', pinCodeRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/degree', degreeRoutes);
app.use('/api/specialization' , specializationRoutes);
app.use('/api/talent', talentRoutes);
app.use('/api/zone', zoneRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});