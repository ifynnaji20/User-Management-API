'use strict';

const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');

router.post('/signup', authController.signUp);
router.post('/login', authController.login);

module.exports = router

///signup, Handles user registration Calls authController.signUp. Expected to:validate input, hash password,create user, return user without password
//login: Handles authentication,  Calls authController.login. Expected to:find user by email/username, compare password with bcrypt,return token / session info

