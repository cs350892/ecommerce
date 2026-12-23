import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import moment from "moment";
import { OAuth2Client } from "google-auth-library";
import { ErrorHandler } from "../helpers/error.js";
import { hashPassword } from "../helpers/hashPassword.js";
import { validateUser } from "../helpers/validateUser.js";
import {
    createUserDb,
    getUserByEmailDb,
    getUserByUsernameDb,
    createUserGoogleDb,
    changeUserPasswordDb,
} from "../db/user.db.js";
import {
    createResetTokenDb,
    isValidTokenDb,
    setTokenStatusDb,
    deleteResetTokenDb,
} from "../db/auth.db.js";
import { forgotPasswordMail } from "./mail.service.js";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const signToken = (data) =>
    jwt.sign(data, process.env.SECRET, { expiresIn: "1h" });

const signRefreshToken = (data) =>
    jwt.sign(data, process.env.REFRESH_SECRET, { expiresIn: "7d" });

export const signUp = async ({ email, password, fullname, username }) => {
    if (!validateUser(email, password)) {
        throw new ErrorHandler(400, "Invalid email or password (min 6 chars)");
    }

    const existingEmail = await getUserByEmailDb(email);
    if (existingEmail) throw new ErrorHandler(409, "Email already in use");

    const existingUsername = await getUserByUsernameDb(username);
    if (existingUsername) throw new ErrorHandler(409, "Username already in use");

    const hashedPassword = await hashPassword(password);
    const user = await createUserDb({
        email,
        password: hashedPassword,
        fullname,
        username,
    });

    const token = signToken({ id: user.user_id, roles: user.roles });
    const refreshToken = signRefreshToken({ id: user.user_id, roles: user.roles });
    return { token, refreshToken, user };
};

export const login = async ({ email, password }) => {
    if (!validateUser(email, password)) {
        throw new ErrorHandler(400, "Invalid email or password");
    }

    const user = await getUserByEmailDb(email);
    if (!user || !user.password) {
        throw new ErrorHandler(401, "Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new ErrorHandler(401, "Invalid credentials");

    const payload = { id: user.user_id, roles: user.roles, cart_id: user.cart_id };
    const token = signToken(payload);
    const refreshToken = signRefreshToken(payload);
    const { password: _, ...safeUser } = user;
    return { token, refreshToken, user: safeUser };
};

export const googleLogin = async (idToken) => {
    const ticket = await googleClient.verifyIdToken({
        idToken,
        audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { sub, email, name } = ticket.getPayload();
    const defaultUsername = email.split("@")[0] + "_" + sub.slice(-4);

    const user = await createUserGoogleDb({ sub, defaultUsername, email, name });
    const payload = { id: user.user_id, roles: user.roles };
    return {
        token: signToken(payload),
        refreshToken: signRefreshToken(payload),
        user,
    };
};

export const refreshAccessToken = (refreshToken) => {
    if (!refreshToken) throw new ErrorHandler(401, "Refresh token missing");
    try {
        const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
        const payload = { id: decoded.id, roles: decoded.roles, cart_id: decoded.cart_id };
        return {
            token: signToken(payload),
            refreshToken: signRefreshToken(payload),
        };
    } catch {
        throw new ErrorHandler(401, "Invalid refresh token");
    }
};

export const forgotPassword = async (email) => {
    const user = await getUserByEmailDb(email);
    if (!user) throw new ErrorHandler(404, "Email not found");

    await setTokenStatusDb(email);
    const token = crypto.randomBytes(32).toString("hex");
    const expireDate = moment().add(1, "hour").format("YYYY-MM-DD HH:mm:ss");

    await createResetTokenDb({ email, expireDate, token });
    await forgotPasswordMail(email, token);
};

export const resetPassword = async ({ token, email, password }) => {
    const curDate = moment().format("YYYY-MM-DD HH:mm:ss");
    const valid = await isValidTokenDb({ token, email, curDate });
    if (!valid) throw new ErrorHandler(400, "Invalid or expired reset token");

    const hashedPassword = await hashPassword(password);
    await changeUserPasswordDb(hashedPassword, email);
    await setTokenStatusDb(email);
    await deleteResetTokenDb(curDate);
};