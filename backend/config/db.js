import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export let dbMode = 'json';

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  
  if (!uri) {
    console.log('⚠️  No MONGODB_URI found in environment. Running in local JSON database mode.');
    dbMode = 'json';
    ensureJsonFilesExist();
    return;
  }

  try {
    // Set short timeout so it fails quickly if server is offline
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('🚀 MongoDB Connected Successfully!');
    dbMode = 'mongodb';
  } catch (error) {
    console.error(`❌ MongoDB connection failed: ${error.message}`);
    console.log('⚠️ Falling back to local JSON database mode.');
    dbMode = 'json';
    ensureJsonFilesExist();
  }
};

const ensureJsonFilesExist = () => {
  const dataDir = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const files = ['bikes.json', 'brands.json', 'users.json'];
  files.forEach(file => {
    const filePath = path.join(dataDir, file);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2));
      console.log(`📝 Created empty fallback database file: backend/data/${file}`);
    }
  });
};
export default connectDB;
