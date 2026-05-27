import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import connectDB, { dbMode } from './config/db.js';
import { dbService } from './config/dbService.js';
import Bike from './models/Bike.js';
import Brand from './models/Brand.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seed = async () => {
  // Wait for database connection setup
  await connectDB();

  try {
    const rawData = fs.readFileSync(path.join(__dirname, 'data', 'seedBikes.json'), 'utf-8');
    const { brands, bikes } = JSON.parse(rawData);

    if (dbMode === 'mongodb') {
      await Bike.deleteMany({});
      await Brand.deleteMany({});
      console.log('🧹 Cleared MongoDB collections.');
    } else {
      const dataDir = path.join(__dirname, 'data');
      fs.writeFileSync(path.join(dataDir, 'bikes.json'), JSON.stringify([], null, 2));
      fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify([], null, 2));
      console.log('🧹 Cleared fallback JSON database files.');
    }

    console.log('🌱 Seeding brands...');
    for (const brand of brands) {
      await dbService.createBrand(brand);
    }
    console.log(`✅ Seeded ${brands.length} brands successfully.`);

    console.log('🌱 Seeding bikes...');
    for (const bike of bikes) {
      await dbService.createBike(bike);
    }
    console.log(`✅ Seeded ${bikes.length} bikes successfully.`);

    console.log('✨ Seeding complete. All set!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding operation failed:', error);
    process.exit(1);
  }
};

seed();
