const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt=require('bcryptjs');
var jwt = require('jsonwebtoken');

const fetchuser=require('../middleware/fetchuser')
const JWT_SECRET='HarryIsCool';






//Route 1:  Create a new user at POST /api/auth/createUser
router.post('/createUser', [
  // Validate the name field before saving the user
  body('name', 'Enter a valid name').isLength({ min: 3 }),
  // Validate the email field before saving the user
  body('email', 'Enter a valid email').isEmail(),
  // Validate the password field before saving the user
  body('password', 'Password must be at least 5 characters').isLength({ min: 5 }),
], async (req, res) => {
  // Check for validation errors from express-validator
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Check whether a user already exists with the same email
    let user = await User.findOne({ email: req.body.email });
    if (user) {
      return res.status(400).json({ error: 'Sorry, a user exists with this email already' });
    }

    const salt=await bcrypt.genSalt(10);

    secPass=await bcrypt.hash(req.body.password,salt);
    // Create and save the new user in MongoDB
    user = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: secPass
    });
    const data={
      user:{
        id:user.id
      }
    }
    const authToken=jwt.sign(data ,JWT_SECRET );
    //console.log(jwtData);
    // Send the created user back as a success response
    res.json({authToken})
    //res.status(201).json({ success: true, user });
  } catch (error) {
    // Log any database or server errors
    console.error(error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
});











//Route 2: Authenticate a user using : POST /api/auth/login .No login required.


router.post('/login', [
  // Validate the email field before saving the user
  body('email', 'Enter a valid email').isEmail(),
  // Validate the password field before saving the user
  body('password', 'Password cannot be blank').exists(),
], async (req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const {email,password}=req.body;
  try {
    let user=await User.findOne({email});
    if(!user)
    {
      return res.status(400).json({error:"Pleaswe try to login using correct credentials"});
    }
    const passCompare=await bcrypt.compare(password,user.password);
    if(!passCompare)
    {
      return res.status(400).json({error:"Pleaswe try to login using correct credentials"});
    }
    const data={
      user:{
        id: user.id
      }
    }
    const authToken=jwt.sign(data ,JWT_SECRET );
    res.send({success:true, authToken})

  } catch (error) {
    // Log any database or server errors
    console.error(error.message);
    res.status(500).json({ error: 'Internal server error' });
  }

});










//Route 3: Get logged in user details : POST /api/auth/getuser . login required.
router.post('/getuser', fetchuser ,async (req, res) => {


  try {
    userId=req.user.id ;
    const user=await User.findById(userId).select("-password")

    res.send(user)
  } catch (error) {
    // Log any database or server errors
      console.error(error.message);
      res.status(500).json({ error: 'Internal server error' });
  }
})




module.exports = router;