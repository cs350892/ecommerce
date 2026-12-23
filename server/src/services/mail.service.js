import nodemailer from "nodemailer";
import { logger } from "../utils/logger.js";

const transPorter = nodemailer.createTransport({


    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    }

});

export const forgotPasswordMail = async (email, token) => {
    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}&email=${email}`;
    try {
        await transPorter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Reset Password",
            html: `<p>Click <a href="${resetUrl}">here </a> to reset your password.This link expires in 1 hour </p>`,
        });
    } catch (error) {
        logger.error(error)
    }
}
