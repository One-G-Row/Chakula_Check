const express = require('express')
const router = express.Router()
//const { createUserData } = require('../controllers/userDataController');
const { protect } = require('../middleware/authMiddleware');

const  {
    getAllUserData, 
    getUserData, 
    createUserData,
    updateUserData,
    deleteUserData
} = require('../controllers/userDataController')


router.route('/')
.get(getAllUserData)
.post(createUserData)

router.route('/:id')
.get(getUserData)
.put(updateUserData)
.delete(deleteUserData)

module.exports = router