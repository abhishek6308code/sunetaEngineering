require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const ExcelJS = require('exceljs');

const Admin = require('./models/Admin');
const Enquiry = require('./models/Enquiry');
const auth = require('./middleware/auth');

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(console.error);

//Excel Format Download data
app.get('/api/admin/enquiries/export', auth, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Leads');

    // Columns
    worksheet.columns = [
      { header: 'Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 18 },
      { header: 'Service', key: 'service', width: 25 },
      { header: 'Sub Service', key: 'subService', width: 30 },
      { header: 'Message', key: 'message', width: 40 },
      { header: 'Date', key: 'createdAt', width: 20 },
    ];

    // Rows
    enquiries.forEach((e) => {
      worksheet.addRow({
        name: e.name,
        email: e.email,
        phone: e.phone,
        service: e.service,
        subService: e.subService,
        message: e.message || '',
        createdAt: new Date(e.createdAt).toLocaleString(),
      });
    });

    // Header styling
    worksheet.getRow(1).font = { bold: true };

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename=leads.xlsx'
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Excel export failed' });
  }
});

  // 🔐 ADMIN SIGNUP
app.post('/api/admin/signup', async (req, res) => {
  const { name, email, password } = req.body;

  const exists = await Admin.findOne({ email });
  if (exists) return res.status(409).json({ error: 'Admin already exists' });

  const hash = await bcrypt.hash(password, 10);
  const admin = await Admin.create({ name, email, password: hash });

  res.status(201).json({ success: true });
});
// 🔐 ADMIN LOGIN
app.post('/api/admin/login', async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });

  const match = await bcrypt.compare(password, admin.password);
  if (!match) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
    expiresIn: '8h',
  });

  res.json({ token });
});
// 📥 GET ALL ENQUIRIES (Protected)
app.get('/api/admin/enquiries', auth, async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 });
  res.json(enquiries);
});



app.post('/api/enquiry', async (req, res) => {
  try {
    const { name, email, phone, service, subService, message } = req.body;

    // Basic validation
    if (!name || !email || !phone || !service || !subService) {
      return res.status(400).json({ error: 'All required fields must be filled' });
    }

    // Email format
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    // Phone validation (India / international)
//     if (!/^\+?[0-9]{10,15}$/.test(phone)) {
//       return res.status(400).json({ error: 'Invalid phone number' });
//     }
// const phoneClean = form.phone.replace(/[^\d+]/g, '');
//     const digits = phoneClean.replace(/\D/g, '');
    if (!phoneClean || !/^[6-9]\d{9}$/.test(digits)) {
        return res.status(400).json({ error: 'Invalid phone number' });}
    // Check duplicate email or phone
    const exists = await Enquiry.findOne({
      $or: [{ email }, { phone }],
    });

    if (exists) {
      return res.status(409).json({
        error: 'Email or phone already registered',
      });
    }

    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
      service,
      subService,
      message,
    });

    res.status(201).json({ success: true, enquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
