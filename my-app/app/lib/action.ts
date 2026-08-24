"use server"
import { signIn,signOut } from "@/auth";
import User from "@/model/user";
import dbConnect from "@/db/dbConnect";
import bcrypt from "bcryptjs";


export const login = async () => {
    await signIn("google", { redirectTo: "/home" })
}

export const logout = async () => {
    await signOut({ redirectTo: "/login" })
}

export const registerUser = async (formData: FormData) => {
    const name = formData.get("name") as string
    const email = (formData.get("email") as string).toLowerCase().trim()
    const password = formData.get("password") as string

    await dbConnect()

    const existingUser = await User.findOne({ email })
    if (existingUser) {
        throw new Error("A user with this email already exists")
    }

    

    await User.create({
        name,
        email,
        password,
        role: "user"
    })

    await signIn("credentials", {
        email,
        password,
        redirectTo: "/home"
    })
}