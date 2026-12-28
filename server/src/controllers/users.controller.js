
import * as userService from "../services/user.service.js"
import * as productService from "../services/product.service.js";

export const getAllUsers = async (req, res) => {
    const users = await userService.getAllUsers();
    res.status(200).json(users);
}


export const getUserById = async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    res.status(200).json(user);
}

export const getUserProfile = async (req, res) => {
    const user = await userService.getUserById(req.user.id);
    res.status(200).json(user);
}

export const updateUser = async (req, res) => {
    const isOwner = req.user.id === Number(req.params.id);
    const isAdmin = req.user.roles?.includes("admin");
    if (!isOwner && !isAdmin) {
        throw new ErrorHandler(403, "Unauthorized");
    }

    const updated = await userService.updateUser({

        id: req.params.id,
        ...req.body
    })
    res.status(200).json({
        updated
    })
}

export const deleteUser = async (req, res) => {

    const deleted = await deleteuser(req.params.id);
    res.status(200).json({
        message: "User deleted Successfully",
        user: deleted
    })
}


