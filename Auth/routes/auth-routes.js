const express = require('express');
const router = express.Router();
const {longinController,registerController} = require('../controllers/controller')

router.post('/login',longinController);
router.post('/register',registerController);


module.exports = router
