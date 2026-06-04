const {constants} = require("../constants.js")
const errorHandler = (err , req , res , next) => {
    const statusCode = res.statusCode ? res.statusCode : 500
    switch(statusCode){
        case constants.validationError:
            res.json({
                title: "Validation Failed",
                message: err.message,
                stackTrace: err.stack
            })
            break;

        case constants.Unauthorized:
            res.json({
                title: "Unauthorized",
                message: err.message,
                stackTrace: err.stack
            })
            break;

        case constants.Forbidden:
            res.json({
                title: "Forbidden",
                message: err.message,
                stackTrace: err.stack
            })
            break;

        case constants.NotFound:
            res.json({
                title: "Not Found",
                message: err.message,
                stackTrace: err.stack
            })
            break;

        default:
            res.json({
                title: "Server Error",
                message: err.message,
                stackTrace: err.stack
            })
            break;
    }
}

module.exports = errorHandler