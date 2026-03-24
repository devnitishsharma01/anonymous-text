const express = require('express');
const router = express.Router();
const messageController = require('../../controllers/MessageController');
const authMiddleware = require("../../middleware/userMiddleware");

//register controllers
router.get('/',authMiddleware, messageController.getMessage);
router.post('/', messageController.createMessage);
router.post('/:id', messageController.deleteMessage);


module.exports = router
