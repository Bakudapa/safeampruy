const Contact = require('../models/Contact');

exports.createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ success: false, message: 'Missing required fields' });

    const contact = new Contact({ name, email, message });
    await contact.save();
    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};
