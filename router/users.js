const express = require('express');
const router = express.Router();
const { Allusers, newUser } = require('../controllers/usersController');

router.get("/all", Allusers);
router.post("/new", newUser);
 module.exports = router;