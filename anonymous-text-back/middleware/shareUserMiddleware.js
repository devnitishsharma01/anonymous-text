const User = require("../model/usersModel");

const shareMiddleware = (async (req, res, next) => {
    const share_id =req.params?.id;
    try {
        if (share_id) {
            const user = await User.findOne({share_id:share_id});
            if (user) {
                req.user = user;
                next();
            } else {
                res.sendStatus(404);
            }
        } else {
            res.sendStatus(403);
        }
    } catch (error) {
        console.error('Error in shareMiddleware:', error);
        res.sendStatus(500);
    }
});

module.exports = shareMiddleware;

