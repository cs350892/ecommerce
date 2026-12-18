import jwt from "jsonwebtoken";
import { apiError } from "../helpers/error";

const verifyToken = (req, res, next) => {

    const token = req.header("auth-token");
    if (!token) {
        throw new apiError(401, "Token missing");
    }

    try {
        const verified = jwt.verify(token, process.env.SECRET);
        req.user = verified;
        next();
    } catch (err) {
        throw new apiError(401, err.message || "invalid token")
    }

}

export default verifyToken;