import { dbService } from '../config/dbService.js';

export const getBrands = async (req, res) => {
  try {
    const brands = await dbService.getBrands();
    res.json(brands);
  } catch (error) {
    console.error('Error fetching brands:', error);
    res.status(500).json({ message: 'Server error fetching brands' });
  }
};

export const createBrand = async (req, res) => {
  const { name, logo, description } = req.body;
  
  if (!name) {
    return res.status(400).json({ message: 'Brand name is required' });
  }

  try {
    const newBrand = await dbService.createBrand({ name, logo, description });
    res.status(201).json(newBrand);
  } catch (error) {
    console.error('Error creating brand:', error);
    if (error.message.includes('already exists')) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error creating brand' });
  }
};

export const deleteBrand = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await dbService.deleteBrand(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Brand not found' });
    }
    res.json({ message: 'Brand deleted successfully', deleted });
  } catch (error) {
    console.error('Error deleting brand:', error);
    res.status(500).json({ message: 'Server error deleting brand' });
  }
};
