import mongoose from 'mongoose';

const bikeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  releaseYear: { type: Number, required: true },
  engineCC: { type: Number, required: true },
  horsepower: { type: Number, required: true },
  topSpeed: { type: Number, required: true },
  torque: { type: Number, required: true }, // in Nm
  weight: { type: Number, required: true }, // in kg
  seatHeight: { type: Number, required: true }, // in mm
  fuelCapacity: { type: Number, required: true }, // in liters
  description: { type: String, required: true },
  images: { type: [String], default: [] },
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.models.Bike || mongoose.model('Bike', bikeSchema);
