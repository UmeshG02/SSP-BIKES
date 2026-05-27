import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB, { dbMode } from './config/db.js';
import { dbService } from './config/dbService.js';
import authRoutes from './routes/auth.js';
import brandRoutes from './routes/brands.js';
import bikeRoutes from './routes/bikes.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/brands', brandRoutes);
app.use('/api/bikes', bikeRoutes);

// Simple healthcheck
app.get('/', (req, res) => {
  res.send({ status: 'running', dbMode });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.message);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;

// Initialize server
const startServer = async () => {
  // Connect to DB (MongoDB or JSON Fallback)
  await connectDB();

  // Create default admin user if none exists
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@sspbikes.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'adminpassword123';
    
    const existingAdmin = await dbService.getUserByEmail(adminEmail);
    if (!existingAdmin) {
      console.log('👤 No admin user found. Creating default admin user...');
      const hashedPassword = await bcrypt.hash(adminPassword, 10);
      await dbService.createUser({
        email: adminEmail,
        password: hashedPassword,
        role: 'admin'
      });
      console.log(`✅ Default admin created successfully. Email: ${adminEmail}`);
    } else {
      console.log(`👤 Admin user verified: ${adminEmail}`);
    }
  } catch (error) {
    console.error('Failed to create default admin:', error.message);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🔥 SSP Super Bikes server running in [${dbMode}] mode on http://127.0.0.1:${PORT}`);
  });
};

startServer();
