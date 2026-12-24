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


export const loginUser = async (req, res) => {
    const { token, refreshToken, user } = await authService.login(req.body);
    res.cookie("refreshToken", refreshToken, cookieOptions);
    res.status(200).json({ token, user });
}


export const googleLogin = async (req, res) => {
    const { token, refreshToken, user } = await authService.googleLogin(req.body.token);
    res.cookie("refreshToken", refreshToken, cookieOptions);
    res.status(200).json({
        token,
        user
    })
};

export const forgotPassword = async (req, res) => {
    await authService.forgotPassword(req.body.email);
    res.json({ status: "OK" });
}

export const resetPassword = async (req, res) => {
    await authService.resetPassword(req.body);
    res.json({
        status: "OK",
        message: "Password updated"
    })

};

