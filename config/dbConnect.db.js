const mysql = require('mysql2/promise');
const {HOST,USERNAME,DATABASE,PASSWORD,CONNECTIONLIMIT} = require('./db.config');

const connPool = mysql.createPool({
  host: HOST,
  user: USERNAME,
  database: DATABASE,
  password: PASSWORD,
  connectionLimit: CONNECTIONLIMIT
});

module.exports = connPool;   //This creates a connection pool. instead of opening a new connection for every request which slows down the server. This is the connection others application use to talk to database.