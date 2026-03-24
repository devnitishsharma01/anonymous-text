const User = require('../model/usersModel');
const bcrypt = require('bcrypt');
const generateToken = require('../config/jwt/jwtToken');
const {v4: uuidv4} = require('uuid');


exports.createUser = async (req, res) => {
    try {
        const { name } = req.body;
        console.log("print", req)
        // Generate a token for the newly created user
        let payload = {
            name,
        };
        // Create a new user

        const newUser = new User(payload);
        await newUser.save();
        const token = generateToken(newUser.id);



        const responseUser = {
            name: newUser.name,
            share_id: newUser.share_id,
            password: newUser.password,
            username: newUser.username,
        };

        res.json({ message: 'User created successfully', user: responseUser, token: token });
    } catch (error) {
        if (error.message === 'Username already exists') {
            return res.status(400).json({ error: error.message });
        }
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

exports.userLogin = async (req, res) => {
    try {
        const {username, password} = req.body;
        const userResponse = await User.findOne({username});
        if (!userResponse?.id) {
            return res.status(401).json({error: 'Invalid username or password'});
        }
        if (parseInt(password) !== userResponse.password) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }
        const responseUser = {
            name: userResponse.name,
            share_id: userResponse.share_id,
            password: userResponse.password,
            username: userResponse.username,
        };

        res.status(200).json({message: 'Login successful', user: responseUser, token: generateToken(userResponse?.id)});
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({error: 'Internal server error'});
    }
}


exports.getShareUser = async (req, res) => {
    try {

        if (!req.user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const responseUser = {
            name: req.user.name,
            username: req.user.username,
            share_id: req.user.share_id,
            id: req.user._id
        };
        // Return the user information in the response
        res.json(responseUser);
    } catch (error) {
        console.error('Error getting user:', error);
        res.status(500).json({error: 'Internal server error'});
    }
}


exports.getUser = async (req, res) => {
    try {
        // Retrieve user information using the authenticated user's ID
        const userId = req.user._id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({error: 'User not found'});
        }

        // Return the user information in the response
        res.json({user});
    } catch (error) {
        console.error('Error getting user:', error);
        res.status(500).json({error: 'Internal server error'});
    }
}
exports.deleteUser = async (req, res) => {
    console.log("delete user");
    res.json("get user")
}
