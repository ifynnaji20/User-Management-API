const authService = require('../services/auth.service');

async function signUp(req, res) {
  try {
     console.log(req.body)  
    const user = await authService.signUp(req.body); 
    res.status(201).json({ message: 'User created', user});
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.status(200).json({ message: 'Login successful', ...result });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

module.exports = { signUp, login };