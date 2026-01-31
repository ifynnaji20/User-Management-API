const createUserSchema  = require('../validator/validateData');
const userDB = require('../db/user.db');


// console.log('userDB loaded from:', require.resolve('../db/user.db'));
// console.log('userDB keys:', Object.keys(userDB));



const {JWT_SECRET} = require('../config/env.config');
const jwt = require('jsonwebtoken');

const {BadRequestError, ConflictError} = require('../errors/httpErrors');
const {passwordHash, comparePassword } = require('../utils/passwordHashing.utils');

const JWT_EXPIRES_IN = '15d'; // token valid for 30 days

// Signs up a new user (Admin or Teacher)
async function signUp(data) {
  const validatedData =  createUserSchema.parse(data); //Validates user input
  const existingUser = await userDB.getUserByEmail (validatedData.email);// Checks if email exists 
  if (existingUser) throw ConflictError ('Email already in use');

  const hashedPassword = await passwordHash(validatedData.password); //has password

// Create user
const userToCreate = { ...validatedData, password: hashedPassword }; //Everything under validated data(email, role, etc) excepts password, so we sent in an hashed password instead
  const user = await userDB.createUser(userToCreate);

  //Lets remove password from response, because its a vital credential
  const { password, ...userWithoutPassword } = user.toJSON();
  return userWithoutPassword;
}
// LogIn up a new user (Admin or Teacher)
async function login(email, password) {

    const user = await userDB.getUserByEmail(email); //  Find user by email
    if (!user) throw new BadRequestError ('Invalid email');

    const isPasswordValid = await comparePassword(password, user.password);  // Compare passwords
    if (!isPasswordValid) throw new BadRequestError('Incorrect password');

  // Create JWT payload
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role
  };

  // Sign JWT
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

  //Return token and user info
  const {password:_, ...userWithoutPassword } = user.toJSON();
  return { token, user: userWithoutPassword };
}

module.exports = {
  signUp,
  login
};
// Its job is to handle the business logic for:

// registering users

// logging users in

// hashing passwords

// checking passwords

// generating JWT tokens