const express = require('express');
const {login} = require('../controllers/loginController')
const {register} = require('../controllers/registerController')
const router = express.Router();

router.post('/login',login)
router.post('/register',register)

router.get('/login', getLoginPage);
router.get('/register', getRegisterPage);



module.exports = router;