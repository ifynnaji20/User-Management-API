const bcrypt = require('bcrypt');
const saltRounds = 10;  //it is is an integar that detemines the number of times the hashing algorithm is applied. the more rounds, the stronger the hash. We can adjust the number of rounds higher, but its will slow down execution a bit.

async function passwordHash(password) {
  const salt = await bcrypt.genSalt(saltRounds);
  const hashedpassword = await bcrypt.hash(password, salt);

  return hashedpassword;
};

async function comparePassword (password, hashedpassword) {
  const comparedPassword = await 
  bcrypt.compare(password, hashedpassword);

  return comparedPassword;
}

module.exports = { passwordHash, comparePassword};