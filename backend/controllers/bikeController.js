import { dbService } from '../config/dbService.js';

export const getBikes = async (req, res) => {
  try {
    const bikes = await dbService.getBikes(req.query);
    res.json(bikes);
  } catch (error) {
    console.error('Error fetching bikes:', error);
    res.status(500).json({ message: 'Server error fetching bikes' });
  }
};

export const getBikeById = async (req, res) => {
  const { id } = req.params;
  try {
    const bike = await dbService.getBikeById(id);
    if (!bike) {
      return res.status(404).json({ message: 'Bike not found' });
    }
    res.json(bike);
  } catch (error) {
    console.error('Error fetching bike by id:', error);
    res.status(500).json({ message: 'Server error fetching bike details' });
  }
};

export const createBike = async (req, res) => {
  try {
    const bikeData = {
      name: req.body.name,
      brand: req.body.brand,
      price: Number(req.body.price),
      releaseYear: Number(req.body.releaseYear),
      engineCC: Number(req.body.engineCC),
      horsepower: Number(req.body.horsepower),
      topSpeed: Number(req.body.topSpeed),
      torque: Number(req.body.torque),
      weight: Number(req.body.weight),
      seatHeight: Number(req.body.seatHeight),
      fuelCapacity: Number(req.body.fuelCapacity),
      description: req.body.description,
      images: req.body.images || [],
      isFeatured: req.body.isFeatured === true || req.body.isFeatured === 'true'
    };

    // Basic validation
    if (!bikeData.name || !bikeData.brand || !bikeData.price) {
      return res.status(400).json({ message: 'Name, Brand and Price are required fields' });
    }

    const newBike = await dbService.createBike(bikeData);
    res.status(201).json(newBike);
  } catch (error) {
    console.error('Error creating bike:', error);
    res.status(500).json({ message: 'Server error creating bike' });
  }
};

export const updateBike = async (req, res) => {
  const { id } = req.params;
  try {
    const bikeData = { ...req.body };
    
    // Type conversion for numbers if present
    const numericFields = ['price', 'releaseYear', 'engineCC', 'horsepower', 'topSpeed', 'torque', 'weight', 'seatHeight', 'fuelCapacity'];
    numericFields.forEach(field => {
      if (bikeData[field] !== undefined) {
        bikeData[field] = Number(bikeData[field]);
      }
    });

    if (bikeData.isFeatured !== undefined) {
      bikeData.isFeatured = bikeData.isFeatured === true || bikeData.isFeatured === 'true';
    }

    const updated = await dbService.updateBike(id, bikeData);
    if (!updated) {
      return res.status(404).json({ message: 'Bike not found' });
    }
    
    res.json(updated);
  } catch (error) {
    console.error('Error updating bike:', error);
    res.status(500).json({ message: 'Server error updating bike' });
  }
};

export const deleteBike = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await dbService.deleteBike(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Bike not found' });
    }
    res.json({ message: 'Bike deleted successfully', deleted });
  } catch (error) {
    console.error('Error deleting bike:', error);
    res.status(500).json({ message: 'Server error deleting bike' });
  }
};
