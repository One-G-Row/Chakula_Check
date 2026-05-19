const jwt = require('jsonwebtoken');
const User = require('../models/Signup')

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt with email:", email); // Debugging log
  console.log("Login attempt with password:", password); // Debugging log

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET, // ✅ must match what authMiddleware uses
      { expiresIn: '30d' }
    );
    res.json({ token,
        id: user._id
     });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

exports.getAllUsers = async(req, res, next) => {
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

exports.getUser = async(req, res, next) => {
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

exports.createUser = async (req, res, next) => {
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

exports.updateUser = async (req, res, next) => {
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

exports.deleteUser = async (req, res, next) => {
    try{
        const user = await User.findByIdAndDelete(req.params.id)

        if(!user){
           return res.status(404).json({
            success: false,
            message: 'User not found'
           })
        }

        res.status(200).json({
            status: true,
            message: "User deleted successfully",
            data: {}
        })
    }catch(err){
        next(err)
    }
}