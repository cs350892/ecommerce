import { query } from "../config/index.js";

export const getAllUsersDb = async () => {
    const { rows: users } = await query(
        "SELECT user_id, email, fullname, username, roles, address, city, state, country, created_at FROM users"
    );
    return users;
};

export const createUserDb = async ({ username, password, email, fullname }) => {
    const { rows: user } = await query(
        `INSERT INTO users(username, password, email, fullname)
     VALUES($1, $2, $3, $4)
     RETURNING user_id, username, email, fullname, roles, address, city, state, country, created_at`,
        [username, password, email, fullname]
    );
    return user[0];
};

export const getUserByIdDb = async (id) => {
    const { rows: user } = await query(
        `SELECT users.*, cart.id AS cart_id
     FROM users
     LEFT JOIN cart ON cart.user_id = users.user_id
     WHERE users.user_id = $1`,
        [id]
    );
    return user[0];
};

export const getUserByUsernameDb = async (username) => {
    const { rows: user } = await query(
        `SELECT users.*, cart.id AS cart_id
     FROM users
     LEFT JOIN cart ON cart.user_id = users.user_id
     WHERE lower(users.username) = lower($1)`,
        [username]
    );
    return user[0];
};

export const getUserByEmailDb = async (email) => {
    const { rows: user } = await query(
        `SELECT users.*, cart.id AS cart_id
     FROM users
     LEFT JOIN cart ON cart.user_id = users.user_id
     WHERE lower(email) = lower($1)`,
        [email]
    );
    return user[0];
};

export const updateUserDb = async ({
    username,
    email,
    fullname,
    id,
    address,
    city,
    state,
    country,
}) => {
    const { rows: user } = await query(
        `UPDATE users
     SET username = $1, email = $2, fullname = $3, address = $4, city = $5, state = $6, country = $7
     WHERE user_id = $8
     RETURNING username, email, fullname, user_id, address, city, country, state`,
        [username, email, fullname, address, city, state, country, id]
    );
    return user[0];
};

export const deleteUserDb = async (id) => {
    const { rows: user } = await query(
        "DELETE FROM users WHERE user_id = $1 RETURNING user_id, email, username",
        [id]
    );
    return user[0];
};

export const createUserGoogleDb = async ({ sub, defaultUsername, email, name }) => {
    const { rows } = await query(
        `INSERT INTO users(google_id, username, email, fullname)
     VALUES($1, $2, $3, $4)
     ON CONFLICT (email)
     DO UPDATE SET google_id = $1, fullname = $4
     RETURNING *`,
        [sub, defaultUsername, email, name]
    );
    return rows[0];
};

export const changeUserPasswordDb = async (hashedPassword, email) => {
    return query("UPDATE users SET password = $1 WHERE email = $2", [
        hashedPassword,
        email,
    ]);
};