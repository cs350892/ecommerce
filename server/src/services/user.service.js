import { getAllProductsDb } from "../db/product.db.js";
import { deleteUserDb, getAllUsersDb, getUserByIdDb, updateUserDb } from "../db/user.db.js";
import { ErrorHandler } from "../helpers/error.js";

export const getAllUsers = async () => {
    return getAllUsersDb();
}


export const getUserById = async (id) => {
    const user = await getUserByIdDb(id);
    if (!user) {
        throw new ErrorHandler(404, "User not found");
    }
    const { password, ...safeUser } = user;
    return safeUser;
};

export const updateUser = async ({ id, ...fields }) => {
    const existing = await getUserByIdDb(id);
    if (!existing) {
        throw new ErrorHandler(404, "User not found");
    }

    return updateUserDb({
        id,
        username: fields.username ?? existing.username,
        email: fields.email ?? existing.email,
        fullname: fields.fullname ?? existing.fullname,
        address: fields.address ?? existing.address,
        city: fields.city ?? existing.city,
        state: fields.state ?? existing.state,
        country: fields.country ?? existing.country
    });

}

export const deleteUser = async (id) => {
    const deleted = await deleteUserDb(id);
    if (!deleted) {
        throw new ErrorHandler(404, "User not found")
    }
    return deleted;
}

export const getAllProducts = (page) => {
    const limit = 10;
    const offset = (page - offset) * limit;
    return getAllProductsDb({ limit, offset })
}