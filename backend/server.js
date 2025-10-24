import express from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to Local MongoDB
mongoose.connect(
    'mongodb://127.0.0.1:27017/legal_assistant')
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// // Connect to MongoDB Atlas
// mongoose.connect(
//     'mongodb+srv://gowthamkumar2507_db_user:Basha%401607@legalmate.2ifsl1i.mongodb.net/legal_assistant?retryWrites=true&w=majority&appName=LegalMate'
// )
//     .then(() => console.log('✅ MongoDB Atlas connected successfully'))
//     .catch(err => console.error('❌ MongoDB connection error:', err));

// Your schemas, routes, and rest of server code go here...

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// User Schema
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Document Schema
const documentSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    filename: { type: String, required: true },
    originalName: { type: String, required: true },
    fileSize: { type: Number, required: true },
    uploadDate: { type: Date, default: Date.now },
    summary: { type: String },
    analysisResults: { type: Object }
});

const Document = mongoose.model('Document', documentSchema);

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create user
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        res.json({
            message: 'Login successful',
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Document Routes
app.post('/api/documents/upload', async (req, res) => {
    try {
        const { userId, filename, originalName, fileSize, summary, analysisResults } = req.body;

        const document = new Document({
            userId,
            filename,
            originalName,
            fileSize,
            summary,
            analysisResults
        });

        await document.save();

        res.status(201).json({
            message: 'Document uploaded successfully',
            document
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

app.get('/api/documents/user/:userId', async (req, res) => {
    try {
        const documents = await Document.find({ userId: req.params.userId })
            .sort({ uploadDate: -1 });

        res.json(documents);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});