const User = require('../models/Signup')


exports.getSignupUsers = async(req, res, next) => {
    try{
        const users = await User.find()

        res.status(200).json({
            success: true,
            count: users.length, 
            data: users
        })
    }catch(err){
        next(err)
    }
}

exports.getSignupUser = async(req, res, next) => {
    try{
        const user = await User.findById(req.params.id)

        if(!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.status(200).json({
            success: true,
            data: user
        })
    }
    catch(err){
        next(err)
    }
}

exports.createSignupUser = async (req, res, next) => {
    try{
        const user = await User.create(req.body)
        
        res.status(201).json({
            success: true,
            data: user
        })
    } catch(err){
        next(err)
    }
}

exports.updateSignupUser = async (req, res, next) => {
    try{
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,  //Return updated document
                runValidators: true //Run schema validators
            }
        )

        if(!user){
            return res.status(404).json({
                success: false,
                message: 'User not found'
            })
        }

        res.status(200).json({
              success: true,
              data: user,  
        })

    }catch(err){
        next(err)
    }
}

exports.deleteSignupUser = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)

        if(!user){
           return res.status(404).json({
            success: false,
            message: 'User not found'
           })
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: {}
        })
    }catch(err){
        next(err)
    }
}