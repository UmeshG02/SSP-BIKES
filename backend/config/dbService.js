import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { dbMode } from './db.js';
import User from '../models/User.js';
import Brand from '../models/Brand.js';
import Bike from '../models/Bike.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');

// Helper to read JSON file
const readJson = (file) => {
  try {
    const filePath = path.join(DATA_DIR, file);
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error(`Error reading ${file}:`, err);
    return [];
  }
};

// Helper to write JSON file
const writeJson = (file, data) => {
  try {
    const filePath = path.join(DATA_DIR, file);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error writing to ${file}:`, err);
  }
};

export const dbService = {
  // === BIKES OPERATIONS ===
  async getBikes(query = {}) {
    if (dbMode === 'mongodb') {
      let filter = {};
      
      if (query.brand) filter.brand = query.brand;
      if (query.search) filter.name = { $regex: query.search, $options: 'i' };
      
      // Price range
      if (query.minPrice || query.maxPrice) {
        filter.price = {};
        if (query.minPrice) filter.price.$gte = Number(query.minPrice);
        if (query.maxPrice) filter.price.$lte = Number(query.maxPrice);
      }
      
      // Engine CC range
      if (query.minCC || query.maxCC) {
        filter.engineCC = {};
        if (query.minCC) filter.engineCC.$gte = Number(query.minCC);
        if (query.maxCC) filter.engineCC.$lte = Number(query.maxCC);
      }

      // Horsepower range
      if (query.minHP || query.maxHP) {
        filter.horsepower = {};
        if (query.minHP) filter.horsepower.$gte = Number(query.minHP);
        if (query.maxHP) filter.horsepower.$lte = Number(query.maxHP);
      }

      // Top Speed range
      if (query.minSpeed || query.maxSpeed) {
        filter.topSpeed = {};
        if (query.minSpeed) filter.topSpeed.$gte = Number(query.minSpeed);
        if (query.maxSpeed) filter.topSpeed.$lte = Number(query.maxSpeed);
      }

      let sortOptions = {};
      if (query.sort) {
        if (query.sort === 'price_asc') sortOptions.price = 1;
        else if (query.sort === 'price_desc') sortOptions.price = -1;
        else if (query.sort === 'speed_desc') sortOptions.topSpeed = -1;
        else if (query.sort === 'year_desc') sortOptions.releaseYear = -1;
      } else {
        sortOptions.createdAt = -1;
      }

      return await Bike.find(filter).sort(sortOptions);
    } else {
      // Local JSON implementation
      let bikes = readJson('bikes.json');

      if (query.brand) {
        bikes = bikes.filter(b => b.brand.toLowerCase() === query.brand.toLowerCase());
      }
      if (query.search) {
        const s = query.search.toLowerCase();
        bikes = bikes.filter(b => b.name.toLowerCase().includes(s));
      }
      if (query.minPrice) {
        bikes = bikes.filter(b => b.price >= Number(query.minPrice));
      }
      if (query.maxPrice) {
        bikes = bikes.filter(b => b.price <= Number(query.maxPrice));
      }
      if (query.minCC) {
        bikes = bikes.filter(b => b.engineCC >= Number(query.minCC));
      }
      if (query.maxCC) {
        bikes = bikes.filter(b => b.engineCC <= Number(query.maxCC));
      }
      if (query.minHP) {
        bikes = bikes.filter(b => b.horsepower >= Number(query.minHP));
      }
      if (query.maxHP) {
        bikes = bikes.filter(b => b.horsepower <= Number(query.maxHP));
      }
      if (query.minSpeed) {
        bikes = bikes.filter(b => b.topSpeed >= Number(query.minSpeed));
      }
      if (query.maxSpeed) {
        bikes = bikes.filter(b => b.topSpeed <= Number(query.maxSpeed));
      }

      // Sort
      if (query.sort) {
        if (query.sort === 'price_asc') bikes.sort((a, b) => a.price - b.price);
        else if (query.sort === 'price_desc') bikes.sort((a, b) => b.price - a.price);
        else if (query.sort === 'speed_desc') bikes.sort((a, b) => b.topSpeed - a.topSpeed);
        else if (query.sort === 'year_desc') bikes.sort((a, b) => b.releaseYear - a.releaseYear);
      } else {
        bikes.reverse(); // Newest first
      }

      return bikes;
    }
  },

  async getBikeById(id) {
    if (dbMode === 'mongodb') {
      return await Bike.findById(id);
    } else {
      const bikes = readJson('bikes.json');
      return bikes.find(b => b._id === id) || null;
    }
  },

  async createBike(bikeData) {
    if (dbMode === 'mongodb') {
      const bike = new Bike(bikeData);
      return await bike.save();
    } else {
      const bikes = readJson('bikes.json');
      const newBike = {
        _id: uuidv4(),
        ...bikeData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      bikes.push(newBike);
      writeJson('bikes.json', bikes);
      return newBike;
    }
  },

  async updateBike(id, bikeData) {
    if (dbMode === 'mongodb') {
      return await Bike.findByIdAndUpdate(id, bikeData, { new: true });
    } else {
      const bikes = readJson('bikes.json');
      const index = bikes.findIndex(b => b._id === id);
      if (index === -1) return null;
      
      const updatedBike = {
        ...bikes[index],
        ...bikeData,
        updatedAt: new Date().toISOString()
      };
      bikes[index] = updatedBike;
      writeJson('bikes.json', bikes);
      return updatedBike;
    }
  },

  async deleteBike(id) {
    if (dbMode === 'mongodb') {
      return await Bike.findByIdAndDelete(id);
    } else {
      const bikes = readJson('bikes.json');
      const index = bikes.findIndex(b => b._id === id);
      if (index === -1) return null;
      const deletedBike = bikes[index];
      const filtered = bikes.filter(b => b._id !== id);
      writeJson('bikes.json', filtered);
      return deletedBike;
    }
  },

  // === BRANDS OPERATIONS ===
  async getBrands() {
    if (dbMode === 'mongodb') {
      return await Brand.find({}).sort({ name: 1 });
    } else {
      const brands = readJson('brands.json');
      return brands.sort((a, b) => a.name.localeCompare(b.name));
    }
  },

  async createBrand(brandData) {
    if (dbMode === 'mongodb') {
      const brand = new Brand(brandData);
      return await brand.save();
    } else {
      const brands = readJson('brands.json');
      // Prevent duplicates
      if (brands.find(b => b.name.toLowerCase() === brandData.name.toLowerCase())) {
        throw new Error('Brand name already exists');
      }
      const newBrand = {
        _id: uuidv4(),
        ...brandData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      brands.push(newBrand);
      writeJson('brands.json', brands);
      return newBrand;
    }
  },

  async deleteBrand(id) {
    if (dbMode === 'mongodb') {
      return await Brand.findByIdAndDelete(id);
    } else {
      const brands = readJson('brands.json');
      const index = brands.findIndex(b => b._id === id);
      if (index === -1) return null;
      const deletedBrand = brands[index];
      const filtered = brands.filter(b => b._id !== id);
      writeJson('brands.json', filtered);
      return deletedBrand;
    }
  },

  // === USERS OPERATIONS ===
  async getUserByEmail(email) {
    if (dbMode === 'mongodb') {
      return await User.findOne({ email });
    } else {
      const users = readJson('users.json');
      return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
    }
  },

  async createUser(userData) {
    if (dbMode === 'mongodb') {
      const user = new User(userData);
      return await user.save();
    } else {
      const users = readJson('users.json');
      if (users.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
        throw new Error('User email already exists');
      }
      const newUser = {
        _id: uuidv4(),
        ...userData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      users.push(newUser);
      writeJson('users.json', users);
      return newUser;
    }
  }
};
