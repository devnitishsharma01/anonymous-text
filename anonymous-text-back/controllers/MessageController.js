const Message = require('../model/messageModal');
const User = require("../model/usersModel");


exports.getMessage = async (req, res) => {
    try {
        const messages = await Message.find({ user_id: req.user.id, is_active: true });
        res.json({ count: messages.length, result: messages });

    } catch (e) {
        console.error('Error message :', e);
        res.status(500).json({error: 'Internal server error'});
    }
}


exports.createMessage = async (req, res) => {
    try {
        const {message, user_id} = req.body;
        if (!user_id) {
            return res.status(400).json({error: 'User ID is required'});
        }
        const userObj = await User.findOne({share_id:user_id});
        if (!userObj) {
            return res.status(404).json({error: 'User not found'});
        }
        console.log("============",{message, user_id: userObj.id},userObj)
        const messageObj = new Message({message, user_id: userObj.id});
        await messageObj.save();

        res.json({message: 'Message sent successfully!'});

    } catch (e) {
        console.error('Error message :', e);
        res.status(500).json({error: 'Internal server error'});
    }
}

exports.deleteMessage = async (req, res) => {
    try {
        const { is_active} = req.body;
        const id =req.params?.id;
        await Message.findByIdAndUpdate(id, {is_active});
        res.json({ message: 'Message deactivated successfully' });
    } catch (error) {
        console.error('Error getting user:', error);
        res.status(500).json({error: 'Internal server error'});
    }

}
