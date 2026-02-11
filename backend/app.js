const express = require('express');
const app = express();
const User = require('./Models/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());           


//register route
app.post('/register', async (req, res) => {
    try{
        // user details from request body
        const {Username, Password} = req.body;
       console.log(Username, Password);
        const existingUser = await User.findOne({Username});
       
        if(existingUser){
            return res.status(400).json({message: 'Username already exists'});
        }

        //2. hash the password and save the user to the database
        const hashedPassword = await bcrypt.hash(Password, 10);
        const newUser = new User({Username, Password: hashedPassword});
       
        await newUser.save();
       

        res.status(201).json({message: 'User registered successfully'});
    } catch (err) {
        console.error('Error registering user:', err);
        res.status(500).json({message: 'Server error'});
    }

});

//login route
app.post('/login', async (req, res) => {
    try{
        const {Username, Password} = req.body;
        const userData = await User.findOne({Username});
       

        if(!userData){
            return res.status(400).json({message: 'Invalid username or password'});
        } 

        const isPasswordValid = await bcrypt.compare(Password, userData.Password);
        if(!isPasswordValid){
            return res.status(400).json({message: 'Invalid username or password'});
        }

        const token = jwt.sign(
            {Username: userData.Username, role: userData.role},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );

        res.json({
            success: true,
            message: 'Login successful',
            token});
    } catch (err) {
        console.error('Error logging in user:', err);
        res.status(500).json({message: 'Server error'});

    }

});

//get all users route
app.get('/users', async (req, res) => {
    try {
        const users = await User.find({}).select('Username role'); // Exclude password from response
        res.json(users);
    } catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({message: 'Server error'});
    }
});




module.exports = app;