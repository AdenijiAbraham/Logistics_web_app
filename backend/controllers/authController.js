const userRoleModel = require('../models/userRoleModel'); // Import User model
const bcrypt = require('bcryptjs'); // Import bcrypt for password comparison
const generateToken = require('../utilities/generateToken'); // Import function to generate JWT
const vendorModel = require('../models/vendorModel');

// Register new user
const registerUser = async (req, res) => {
   try {
    const { name, email, password } = req.body; // Extract details from request body

    // Check if the email is already in use
    const userExists = await userRoleModel.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    // Create new user in the database
    const user = await userRoleModel.create({ name, email, password });

    if (user) {
        res.status(201).json({ 
            _id: user.id, 
            name: user.name, 
            email: user.email, 
            token: generateToken(user.id) // Generate JWT for authentication
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' }); // Error handling
    }
   } catch (error) {
    console.log(error)
   }
};

// vendor registration
const registerVendor = async (req, res) => {
   try {
    const { name, email, password, companyName, businessType } = req.body;

    // Check if vendor already exists
    const vendorExists = await vendorModel.findOne({ email });
    if (vendorExists) return res.status(400).json({ message: 'Vendor already exists' });

    // Create new vendor
    const vendor = await vendorModel.create({ name, email, password, companyName, businessType });

    if (vendor) {
        res.status(201).json({ 
            _id: vendor.id, 
            name: vendor.name, 
            email: vendor.email, 
            companyName: vendor.companyName,
            businessType: vendor.businessType,
            role: vendor.role,
            token: generateToken(vendor.id)
        });
    } else {
        res.status(400).json({ message: 'Invalid vendor data' });
    }
   } catch (error) {
    console.log(error)
   }
};

// Login user
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body; // Extract credentials from request body
        const user = await userRoleModel.findOne({ email }); // Find user by email
    
        // Compare passwords and check if the user exists
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({ 
                _id: user.id, 
                name: user.name, 
                email: user.email, 
                token: generateToken(user.id) // Generate JWT for authentication
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials' }); // Unauthorized response
        }
    } catch (error) {
        console.log(error)
    }
};


// Login Vendor
const loginVendor = async (req, res) => {
   try {
    const { email, password } = req.body;
    const vendor = await vendorModel.findOne({ email });

    if (vendor && (await bcrypt.compare(password, vendor.password))) {
        res.json({ 
            _id: vendor.id, 
            name: vendor.name, 
            email: vendor.email, 
            companyName: vendor.companyName,
            businessType: vendor.businessType,
            role: vendor.role,
            token: generateToken(vendor.id),
            msg: "Vendor logged in successfully",
        });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
   } catch (error) {
    console.log(error)
   }
};



module.exports = { registerUser, loginUser, registerVendor, loginVendor}; // Export functions