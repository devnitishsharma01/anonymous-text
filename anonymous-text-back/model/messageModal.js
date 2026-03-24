const mongoose = require("mongoose");

const messageSchema = mongoose.Schema({
    message: {
        type: String,
    }, user_id: {
        type: String, required: [true, "User is required"],
    },
    is_active: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Message", messageSchema);
