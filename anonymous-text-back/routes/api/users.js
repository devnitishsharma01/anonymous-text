const express = require('express');
const router = express.Router();
const userController = require('../../controllers/UsersController');
const authMiddleware = require('../../middleware/userMiddleware');
const shareMiddleware = require('../../middleware/shareUserMiddleware');

//register controllers
router.post('/', userController.createUser);
router.post('/login', userController.userLogin);
router.get('/', authMiddleware,userController.getUser);
router.get('/:id',shareMiddleware, userController.getShareUser);
router.delete('/', userController.deleteUser);


module.exports = router
