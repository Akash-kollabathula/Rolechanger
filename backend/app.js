const express = require('express');
const app = express();
 const User = require('./Models/db');
 app.use(express.urlencoded({ extended: false }));
app.use(express.json());           
app.post('/login', async (req, res) => {
    try {
    const { username, password } = req.body;
        const userData = await User.findOne({ username, password });                
        if (userData) {
            res.json({ success: true, message: 'Login successful', role: userData.role });
        } else {
            res.json({ success: false, message: 'Invalid username or password' });
        }           
    } catch (err) {
        console.error('Error during login:', err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

app.get('/users', async (req, res) => {
    try {
        const users = await User.find({}, 'username role'); // Fetch only username and role
        res.json(users);
    }
    catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ success: false, message: 'Server error' });
    }           

});

app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.json({ success: false, message: 'Username already exists' });
        }       const newUser = new User({ username, password });   
            await newUser.save();  
             res.status(201).json({ success: true, message: 'User registered successfully',data:newUser });   
            } catch (err) {
        console.error('Error registering user:', err);
        res.status(500).json({ success: false, message: 'Server error' });
    }          
});         




module.exports = app;