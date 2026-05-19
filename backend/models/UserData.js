const mongoose = require('mongoose')

const UserDataSchema = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Login',
        required: [true, 'User ID is required']
    },
    FoodItem: {
        type: String,
        required: [true, 'Food item is required'],
        trim: true,
        maxlength: [100, 'Food item cannot be more than 100 characters']
    },
    ScanCount: {
        type: Number,
        required: [true, 'Scan count is required']
    },
    ScanTime: {
        type: Date,
        required: [true, 'Scan time is required']
    },
    OrganicLevel: {
        type: String,
        required: [true, 'Organic level is required'],
        trim: true
    }, 
    NonOrganicLevel: {
        type: String,
        required: [true, 'Non-organic level is required'],
        trim: true
    }
})

module.exports = mongoose.model('UserData', UserDataSchema)
