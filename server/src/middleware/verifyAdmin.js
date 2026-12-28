
import { apiError } from "../helpers/error.js";

const verifyAdmin = (req, res, next) => {

    const roles = req.user?.roles;

    // console.log("Authenticated user:", req.user);
    // console.log("User roles:", roles);

    if (roles?.includes("admin")) {
        return next();
    }

    throw new apiError(403, "Admin role is required.");
};

export default verifyAdmin;
