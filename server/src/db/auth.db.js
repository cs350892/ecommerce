import { query } from "../config/index.js";

export const isValidTokenDb = async ({
    token, email, curDate
}) => {

    const { rows } = await query(
        `SELECT EXISTS (
       SELECT * FROM "resetTokens" 
       WHERE token = $1 AND email = $2 AND expiration > $3 AND 
       used = $4 
        )`,
        [token, email, curDate, false]
    );
    return rows[0].exists;
}

export const createResetTokenDb = async ({
    email,
    expireDate,
    token
}) => {

    await query(
        `INSERT INTO "resetTokens" (email,expiration,token)
        VALUES($1,$2,$3)`,
        [email, expireDate, token]
    );
    return true;
}


export const setTokenStatusDb = async (email) => {
    await query(
        ` UPDATE "resetTokens" SET used=$1  WHERE email=$2`,
        [true, email]
    )
    return true;
}

export const deleteResetToken = async (curDate) => {
    await query(

        `
        DELETE FROM "resetTokens" WHERE expiration >=$1
        `,
        [curDate]
    )
    return true;
}

export { deleteResetToken as deleteResetTokenDb };
