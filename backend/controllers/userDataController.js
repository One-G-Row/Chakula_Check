const UserData = require('../models/UserData')


exports.getAllUserData = async(req, res, next) => {
    try{
        const userdata = await UserData.find()

        res.status(200).json({
            success: true,
            count: userdata.length, 
            data: userdata
        })
    }catch(err){
        next(err)
    }
}

exports.getUserData = async(req, res, next) => {
    try{
        const userdata = await UserData.findById(req.params.id)

        if(!userdata) {
            return res.status(404).json({
                success: false,
                message: 'User data not found'
            })
        }

        res.status(200).json({
            success: true,
            data: userdata
        })
    }
    catch(err){
        next(err)
    }
}

exports.createUserData = async (req, res, next) => {
    console.log("req.user:", req.user); // ← add this temporarily
    console.log("req.body:", req.body);

    try{
        //const userdata = await UserData.create(req.body)
        //console.log("Created user data: ", userdata)

         const userData = await UserData.create({
            UserId: req.user.id,  // ← pulled from auth middleware, not req.body
            FoodItem: req.body.FoodItem,
            OrganicLevel: req.body.OrganicLevel,
            NonOrganicLevel: req.body.NonOrganicLevel,
            ScanTime: req.body.ScanTime,
            ScanCount: req.body.ScanCount
        });
        res.status(201).json({
            success: true,
            data: userData
        })
    } catch(err){
        next(err)
    }
}

exports.updateUserData = async (req, res, next) => {
    try{
        const userdata = await UserData.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,  //Return updated document
                runValidators: true //Run schema validators
            }
        )

        if(!userdata){
            return res.status(404).json({
                success: false,
                message: 'User data not found'
            })
        }

        res.status(200).json({
              success: true,
              data: userdata,  
        })

    }catch(err){
        next(err)
    }
}

exports.deleteUserData = async (req, res, next) => {
    try{
        const userdata = await UserData.findByIdAndDelete(req.params.id)

        if(!userdata){
           return res.status(404).json({
            success: false,
            message: 'User data not found'
           })
        }

        res.status(200).json({
            status: true,
            message: "User data deleted successfully",
            data: {}
        })
    }catch(err){
        next(err)
    }
}