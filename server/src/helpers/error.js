import { logger } from "../utils/logger";

class apiError extends Error {
    constructor(statusCode, message) {
        super();
        this.statusCode = statusCode;
        this.message = message;
    }
}

const handleError = (err, req, res, next) => {
    const { statusCode, message } = err;
    logger.error(err);
    res.status(statusCode || 500).json({
        statusCode: statusCode || 500,
        message: statusCode === 500 || !statusCode ? "An Error occured" : message,
    })
}

export { apiError, handleError }