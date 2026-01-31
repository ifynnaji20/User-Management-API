const { statusCodes} = require('http-status-codes');
const { SequelizeMethod } = require('sequelize/lib/utils');
const AppError = require('./AppError');

const SequelizeErrorMap = {
  SequelizeValidationError: (err) =>
    new AppError(
      'Validation error',
      statusCodes.BAD_REQUEST,
      err.errors.map(e => ({ field: e.path, message: e.message }))
    ),

    SequelizeUniqueConstrainError: (err) => 
      new AppError(
        'Duplicate field value',
        statusCodes.CONFLICT,
        err.erros.map(e => ({ field: e. path, message: e.message

        }))
      )

};

function handlesequelizeError: ()


//catches errors thrown by Sequelize Catches known database errors from Sequelize

// Converts them into structured, safe errors your system understands

// Attaches HTTP status codes