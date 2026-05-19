const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const SignupSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true,
        maxlength: [100, 'First name cannot be more than 100 characters']
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true,
        maxlength: [100, 'Last name cannot be more than 100 characters']
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters']
    },
    confirmPassword: {
        type: String,
        required: [true, 'Confirm password is required'],
        minlength: [6, 'Confirm password must be at least 6 characters']
    },
    agreeToTerms: {
        type: Boolean,
        required: [true, 'You must agree to the terms and conditions']
    }
})

// ✅ Hash password before saving
SignupSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
})

// ✅ This is the method your signupController is calling
SignupSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

module.exports = mongoose.model('Signup', SignupSchema)
