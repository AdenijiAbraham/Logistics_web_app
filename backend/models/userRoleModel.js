const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Name of the user
    email: { type: String, required: true, unique: true }, // Unique email
    password: { type: String, required: true }, // Encrypted password
    role : {
        type : String,
        enum : ['user', 'admin'],
        default : 'user'
    }
})

// Hash password before saving the user to the database
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next(); // If password is not changed, skip hashing

    const salt = await bcrypt.genSalt(10); // Generate salt for hashing
    this.password = await bcrypt.hash(this.password, salt); // Hash password
    next(); // Move to next middleware
});

module.exports = mongoose.model('User', userSchema); // Export User model