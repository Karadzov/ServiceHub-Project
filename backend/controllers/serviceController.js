import Service from '../models/Service.js';

export const getServices = async (req, res) => {
  try {
    const services = await Service.find().populate('user', 'fullName email');
    return res.status(200).json(services);
  } catch (error) {
    console.error('GET SERVICES ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('user', 'fullName email');

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    return res.status(200).json(service);
  } catch (error) {
    console.error('GET SERVICE ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const createService = async (req, res) => {
  try {
    const { title, category, description, price, location, image } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        message: 'title, category and description are required',
      });
    }

    if (!req.user?._id) {
      return res.status(401).json({
        message: 'Not authorized',
      });
    }

    const service = await Service.create({
      title,
      category,
      description,
      price: Number(price) || 0,
      location: location || '',
      image: image || '',
      user: req.user._id,
    });

    return res.status(201).json(service);
  } catch (error) {
    console.error('CREATE SERVICE ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    service.title = req.body.title || service.title;
    service.category = req.body.category || service.category;
    service.description = req.body.description || service.description;
    service.price = req.body.price !== undefined ? Number(req.body.price) : service.price;
    service.location = req.body.location || service.location;
    service.image = req.body.image || service.image;

    const updatedService = await service.save();

    return res.status(200).json(updatedService);
  } catch (error) {
    console.error('UPDATE SERVICE ERROR:', error);
    return res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }

    await service.deleteOne();

    return res.json({ message: 'Service deleted' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};