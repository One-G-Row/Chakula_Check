const express = require('express')
const router = express.Router()

const  {
    getSignupUsers, 
    getSignupUser, 
    createSignupUser,
    updateSignupUser,
    deleteSignupUser
} = require('../controllers/signupController')


router.route('/')
.get(getSignupUsers)
.post(createSignupUser)

router.route('/:id')
.get(getSignupUser)
.put(updateSignupUser)
.delete(deleteSignupUser)

module.exports = router