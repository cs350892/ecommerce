// import jwt from "jsonwebtoken";
// import { apiError } from "../helpers/error.js";

// const verifyToken = (req, res, next) => {

//     const token = req.header("auth-token");

//     console.log("Authorization:", req.headers.authorization);
//     console.log("All headers:", req.headers);


//     if (!token) {
//         throw new apiError(401, "Token missing");
//     }

//     try {
//         const verified = jwt.verify(token, process.env.SECRET);
//         req.user = verified;
//         next();
//     } catch (err) {
//         throw new apiError(401, err.message || "invalid token")
//     }

// }

// export default verifyToken;

import jwt from "jsonwebtoken";
import { apiError } from "../helpers/error.js";

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new apiError(401, "Token is missing");
    }

    const token = authHeader.split(" ")[1];

    try {
        const verified = jwt.verify(token, process.env.SECRET);

        req.user = verified;
        next();
    } catch (err) {
        throw new apiError(401, err.message || "Invalid token"
        )
    }

}

export default verifyToken;