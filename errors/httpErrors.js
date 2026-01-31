const AppError = require('./AppError');

class BadRequestError extends AppError {
  constructor(message = 'Bad request'){
    super(message, 400);
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'unauthorized'){
    super(message, 401);
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'Forbidden') {
    super(message, 403);
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404);
  }
}

class ConflictError extends AppError {
  constructor(message ='conflicts') {
    super(message, 409);
  }
}

class InternalServerError extends AppError {
  constructor(message = 'Internal server error') {
    super(message, 500);
  }
}

// exporting all custom errors
module.exports = {
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  InternalServerError
};


//httpErros works together with AppError
// This module defines specific HTTP error classes that extend a base AppError. Each class represents a standard HTTP error status, improving code readability, preventing incorrect status codes, and enabling consistent centralized error handling.

//e.g This file creates named HTTP errors so your whole system can say:

// BadRequestError

// UnauthorizedError

// ForbiddenError

// NotFoundError

// ConflictError

// InternalServerError

// instead of random numbers and messages.