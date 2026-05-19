const express = require('express')
const router = express.Router()

const  {
    loginUser,
    getAllUsers, 
    getUser, 
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/loginController')


router.route('/')
.get(getAllUsers)
.post(loginUser)
//.post(createUser)

router.route('/:id')
.get(getUser)
.put(updateUser)
.delete(deleteUser)

module.exports = router