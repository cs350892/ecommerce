import { apiError } from "../helpers/error";

const verifyAdmin = (req, res, next) => {
    const { roles } = req.user?.roles;

    if (roles.includes("admin")) {
        return next();
    }

    throw new apiError(401, "Admin role is required....");
}