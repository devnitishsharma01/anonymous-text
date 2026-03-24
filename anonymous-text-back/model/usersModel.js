const mongoose = require("mongoose");
const bcrypt = require('bcrypt');


const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"],
    },
    username: {
        type: String,
        unique: true

    },
    password: {
        type: Number,
        default: function () {
            return Math.floor(1000 + Math.random() * 9000);
        }
    },
    is_active: {
        type: Boolean,
        default: true
    },
    share_id: {
        type: String,
        unique: true
    }
}, {
    timestamps: true
});
userSchema.pre('save', async function (next) {
    if (!this.username) {
        const firstName = this.name.split(' ')[0].replace(/[^a-zA-Z0-9]/g, '_');
        const randomNumber = Math.floor(1000 + Math.random() * 9000);
        this.username = firstName.toLowerCase() + '-' + randomNumber;
        this.share_id = firstName.toLowerCase() + '_' + Math.random().toString(36).slice(2, 7);
    } else {
        // If username is provided, check for uniqueness
        const existingUser = await this.constructor.findOne({username: this.username});
        if (existingUser) {
            throw new Error('Username already exists');
        }
    }
    next();
})

module.exports = mongoose.model("User", userSchema);
