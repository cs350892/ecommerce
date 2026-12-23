import * as authService from "../services/auth.service.js";

const cookieOptions = {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
};

export const createAccount = async (req, res) => {
    const { token, refreshToken, user } = await authService.signUp(req.body);
    res.cookie("refreshToken", refreshToken, cookieOptions);
    res.status(201).json({
        token,
        user
    })
};


