const Contact = require('../models/Contact');

exports.createContact = async (req, res, next) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ success: false, message: 'Missing required fields' });

    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, data: contact });
  } catch (err) {
    next(err);
  }
};

exports.getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.getAll();
    res.json({ success: true, data: contacts });
  } catch (err) {
    next(err);
  }
};
