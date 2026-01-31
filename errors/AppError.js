class AppError extends Error{
  constructor(message, statusCode, detailes = null) {
    super(message);

    this.statusCode = statusCode;
    this.status = statusCode >= 400 && statusCode  < 500 ? 'fail' : 'error';  //Stores the HTTP code (400, 401, 404, 500…)
// So your global error handler knows what response to send.
    this.details = detailes;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}


module.exports = AppError;


// it  throws a structured error:

// like in ("Invalid email": 400)
// AppError IS USED FOR:

// Invalid login

// Email already exists

// Student not found

// Unauthorized access

// Forbidden role

// Bad request data

// Payment error