const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

router.post("/signup", async(req, res) => {

    const {name, email, password} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        name,
        email,
        password:hashedPassword
    });

    await newUser.save();

    res.json({
        message:"Signup Successful"
    });
});

router.post("/login", async(req, res) => {

    const {email, password} = req.body;

    const user = await User.findOne({email});

    if(!user) {

        return res.json({
            message:"User Not Found"
        });
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password
    );

    if(!validPassword) {

        return res.json({
            message:"Invalid Password"
        });
    }

    const token = jwt.sign(
        {id:user._id},
        "SECRETKEY"
    );

    res.json({
        token
    });
});

module.exports = router;