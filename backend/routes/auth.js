// backend/routes/auth.js
const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { sendPasswordResetEmail, isEmailConfigured } = require('../utils/email');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

const JWT_SECRET = () => process.env.JWT_SECRET || 'your-secret-key';

const signToken = (userId) =>
  jwt.sign({ id: userId }, JWT_SECRET(), { expiresIn: '7d' });

const formatUserResponse = (user) => ({
  id: user._id.toString(),
  _id: user._id,
  username: user.username,
  email: user.email,
  profile: user.profile || {},
  preferences: user.preferences || {},
  rating: user.rating || { average: 0, count: 0 },
  isVerified: Boolean(user.isVerified),
  authProvider: user.authProvider || 'local',
  lastActive: user.lastActive,
  createdAt: user.createdAt
});

const generateUniqueUsername = async (baseRaw) => {
  const sanitized = (baseRaw || 'hacker')
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 18) || 'hacker';

  let candidate = sanitized;
  let counter = 0;
  while (await User.exists({ username: candidate })) {
    counter += 1;
    const suffix = Math.floor(100 + Math.random() * 900);
    candidate = `${sanitized.slice(0, 14)}${counter > 1 ? suffix : Math.floor(10 + Math.random() * 89)}`;
  }
  return candidate;
};

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB file size limit
});

// Register User
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, profile } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const trimmedUsername = username.trim();

    const existingUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { username: trimmedUsername }]
    });

    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists with this email or username'
      });
    }

    const user = new User({
      username: trimmedUsername,
      email: normalizedEmail,
      password,
      authProvider: 'local',
      profile: profile || {}
    });

    await user.save();

    const token = signToken(user._id);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: formatUserResponse(user)
    });
  } catch (error) {
    console.error('Error during registration:', error);
    res.status(500).json({ error: error.message });
  }
});

// Login User
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    if (!user.password && user.authProvider === 'google') {
      return res.status(401).json({
        error: 'This account uses Google Sign-In. Continue with Google or use Forgot Password to set a password.'
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    user.lastActive = new Date();
    await user.save({ validateBeforeSave: false });

    const token = signToken(user._id);

    res.json({
      message: 'Login successful',
      token,
      user: formatUserResponse(user)
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: error.message });
  }
});

// Google OAuth 2.0 Sign-In / Sign-Up
router.post('/google', async (req, res) => {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID;
    if (!clientId) {
      return res.status(503).json({
        error: 'Google Sign-In is not configured on the server yet. Please add GOOGLE_CLIENT_ID to backend/.env.'
      });
    }

    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({ error: 'Google credential token is required.' });
    }

    const client = new OAuth2Client(clientId);
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: clientId
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      return res.status(400).json({ error: 'Unable to retrieve account info from Google.' });
    }
    if (!payload.email_verified) {
      return res.status(401).json({ error: 'Your Google email address is not verified.' });
    }

    const normalizedEmail = payload.email.toLowerCase();
    const googleId = payload.sub;

    let user = await User.findOne({
      $or: [{ googleId }, { email: normalizedEmail }]
    });

    if (user) {
      if (!user.googleId) user.googleId = googleId;
      user.isVerified = true;
      user.lastActive = new Date();
      if (!user.profile) user.profile = {};
      if (!user.profile.avatar && payload.picture) user.profile.avatar = payload.picture;
      if (!user.profile.firstName && payload.given_name) user.profile.firstName = payload.given_name;
      if (!user.profile.lastName && payload.family_name) user.profile.lastName = payload.family_name;
      await user.save({ validateBeforeSave: false });
    } else {
      const baseUsername = payload.email.split('@')[0];
      const username = await generateUniqueUsername(baseUsername);
      user = new User({
        username,
        email: normalizedEmail,
        googleId,
        authProvider: 'google',
        isVerified: true,
        profile: {
          firstName: payload.given_name || payload.name || '',
          lastName: payload.family_name || '',
          avatar: payload.picture || ''
        },
        lastActive: new Date()
      });
      await user.save();
    }

    const token = signToken(user._id);

    res.json({
      message: 'Google sign-in successful',
      token,
      user: formatUserResponse(user)
    });
  } catch (error) {
    console.error('Error during Google sign-in:', error);
    res.status(401).json({ error: 'Google authentication failed. Please try again.' });
  }
});

// Forgot Password - Request Reset Link
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !email.trim()) {
      return res.status(400).json({ error: 'Please provide your email address.' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    const smtpEnabled = isEmailConfigured();
    const genericMessage = 'If an account exists with that email, a password reset link has been sent.';

    if (!user) {
      return res.json({ message: genericMessage });
    }

    // Generate cryptographically secure token and store only its SHA-256 hash
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; // 15 minutes
    await user.save({ validateBeforeSave: false });

    const frontendUrl = (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '');
    const resetUrl = `${frontendUrl}/reset-password/${resetToken}`;

    await sendPasswordResetEmail(
      user.email,
      resetUrl,
      user.profile?.firstName || user.username
    );

    if (!smtpEnabled) {
      return res.json({
        message: 'Email SMTP is not configured locally, so we generated a direct reset link for you below (valid for 15 minutes).',
        devResetUrl: resetUrl,
        devResetToken: resetToken,
        devMode: true
      });
    }

    res.json({ message: genericMessage });
  } catch (error) {
    console.error('Error during forgot password:', error);
    res.status(500).json({ error: 'Failed to process password reset request.' });
  }
});

// Reset Password with Token
router.post('/reset-password/:token', async (req, res) => {
  try {
    const { password } = req.body;
    const { token } = req.params;

    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 characters long.' });
    }

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ error: 'Password reset link is invalid or has expired.' });
    }

    user.password = password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Your password has been reset successfully! You can now sign in.' });
  } catch (error) {
    console.error('Error during password reset:', error);
    res.status(500).json({ error: 'Failed to reset password.' });
  }
});

// Get Current Authenticated User's Profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -resetPasswordToken -resetPasswordExpires');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(formatUserResponse(user));
  } catch (error) {
    console.error('Error fetching current user:', error);
    res.status(500).json({ error: error.message });
  }
});

// Update Profile (with Multer for avatar upload)
router.put('/profile', auth, upload.single('avatar'), async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    if (!user.profile) user.profile = {};
    if (!user.preferences) user.preferences = {};

    const { username, email, removeAvatar } = req.body;
    let profileUpdates = req.body.profile;
    let preferencesUpdates = req.body.preferences;

    if (typeof profileUpdates === 'string') {
      try {
        profileUpdates = JSON.parse(profileUpdates);
      } catch (e) {
        console.error('Failed to parse profile JSON:', e);
        return res.status(400).json({ error: 'Invalid profile data format.' });
      }
    } else if (typeof profileUpdates !== 'object' || profileUpdates === null) {
      profileUpdates = {};
    }

    if (typeof preferencesUpdates === 'string') {
      try {
        preferencesUpdates = JSON.parse(preferencesUpdates);
      } catch (e) {
        console.error('Failed to parse preferences JSON:', e);
        return res.status(400).json({ error: 'Invalid preferences data format.' });
      }
    } else if (typeof preferencesUpdates !== 'object' || preferencesUpdates === null) {
      preferencesUpdates = {};
    }

    if (username !== undefined && username.trim()) user.username = username.trim();
    if (email !== undefined && email.trim()) user.email = email.trim().toLowerCase();

    Object.keys(profileUpdates).forEach(key => {
      if (key !== 'avatarFile') {
        user.profile[key] = profileUpdates[key];
      }
    });

    const deleteLocalAvatarIfAny = (avatarPath) => {
      if (avatarPath && avatarPath.startsWith('/uploads/')) {
        const oldAvatarPath = path.join(__dirname, '..', avatarPath);
        if (fs.existsSync(oldAvatarPath)) {
          fs.unlinkSync(oldAvatarPath);
        }
      }
    };

    if (req.file) {
      deleteLocalAvatarIfAny(user.profile.avatar);
      user.profile.avatar = `/uploads/${req.file.filename}`;
    } else if (removeAvatar === 'true' || profileUpdates.avatar === '') {
      deleteLocalAvatarIfAny(user.profile.avatar);
      user.profile.avatar = '';
    }

    Object.keys(preferencesUpdates).forEach(key => {
      user.preferences[key] = preferencesUpdates[key];
    });

    await user.save();

    const updatedUser = await User.findById(user._id).select('-password -resetPasswordToken -resetPasswordExpires');

    res.json({
      message: 'Profile updated successfully',
      user: formatUserResponse(updatedUser)
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    if (error instanceof multer.MulterError) {
      return res.status(400).json({ error: error.message });
    }
    if (error.message === 'Only image files are allowed!') {
      return res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message || 'Server error updating profile' });
  }
});

// Get a single user by ID (PUBLIC PROFILE VIEW)
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password -email -googleId -resetPasswordToken -resetPasswordExpires');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Error fetching user by ID:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid user ID format' });
    }
    res.status(500).json({ error: error.message || 'Server error fetching user' });
  }
});

// Get all users with filters and search (FOR USER LIST PAGE)
router.get('/', async (req, res) => {
  try {
    const { q, skills, interests, location, university, experienceLevel, page = 1, limit = 12 } = req.query;

    let query = {};

    if (q) {
      query.$or = [
        { 'profile.firstName': new RegExp(q, 'i') },
        { 'profile.lastName': new RegExp(q, 'i') },
        { 'username': new RegExp(q, 'i') },
        { 'profile.bio': new RegExp(q, 'i') },
        { 'profile.major': new RegExp(q, 'i') },
        { 'profile.university': new RegExp(q, 'i') },
        { 'profile.skills': new RegExp(q, 'i') }
      ];
    }

    if (skills) {
      query['profile.skills'] = {
        $in: skills.split(',').map(s => new RegExp(s.trim(), 'i')).filter(Boolean)
      };
    }
    if (interests) {
      query['profile.interests'] = {
        $in: interests.split(',').map(s => new RegExp(s.trim(), 'i')).filter(Boolean)
      };
    }
    if (location) {
      query['profile.location'] = new RegExp(location, 'i');
    }
    if (university) {
      query['profile.university'] = new RegExp(university, 'i');
    }
    if (experienceLevel) {
      query['preferences.experienceLevel'] = experienceLevel;
    }

    const users = await User.find(query)
      .select('-password -email -googleId -resetPasswordToken -resetPasswordExpires')
      .sort({ 'rating.average': -1, createdAt: -1 })
      .limit(parseInt(limit, 10))
      .skip((parseInt(page, 10) - 1) * parseInt(limit, 10));

    const total = await User.countDocuments(query);

    res.json({
      users,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        total,
        pages: Math.ceil(total / parseInt(limit, 10))
      }
    });
  } catch (error) {
    console.error('Error fetching all users with filters:', error);
    res.status(500).json({ error: error.message || 'Server error fetching users' });
  }
});

module.exports = router;
