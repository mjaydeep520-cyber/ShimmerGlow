const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const contactData = {
    [name]: {
      email,
      subject,
      message
    }
  };

  const fileName = `contact-${name}-${Date.now()}.json`;
  const filePath = path.join(__dirname, '../../contact-data', fileName);

  fs.writeFile(filePath, JSON.stringify(contactData, null, 2), (err) => {
    if (err) {
      console.error('Error saving contact data:', err);
      return res.status(500).json({ error: 'Failed to save contact data.' });
    }
    res.status(200).json({ message: 'Contact data saved successfully.' });
  });
});

module.exports = router;
