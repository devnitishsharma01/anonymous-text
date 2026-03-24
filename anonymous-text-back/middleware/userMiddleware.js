const jwt = require('jsonwebtoken')
const User = require("../model/usersModel");

const authMiddleware = (async (req, res, next) => {
    let token;
    const bearerHeader = req.header('authorization');
    if (typeof bearerHeader !== 'undefined') {
        token = bearerHeader.split(" ")[1];
        try {
            if (token) {
                const decoded = jwt.verify(token, process.env.JWT_KEY);
                const user = await User.findById(decoded?.id).select("-password");
                console.log("res.sendStatus(403)", user)
                req.user = user;
                next();
            }
        } catch (e) {
            res.sendStatus(403)
        }
    } else {
        res.sendStatus(403)
    }
});
module.exports = authMiddleware;


