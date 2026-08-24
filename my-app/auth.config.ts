
import { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

export const authconfig ={
    pages:{
        signIn:"/login"
    },
    callbacks:{
        authorized({ auth, request }) {
    const isLoggedIn = !!auth;

    const isHomeProtected =
        request.nextUrl.pathname.startsWith("/home");

    const isAdminProtected =
        request.nextUrl.pathname.startsWith("/admin");

    if (isHomeProtected && !isLoggedIn) {
        return false;
    }

    if (isAdminProtected && !isLoggedIn) {
        return false;
    }

    if (
        isAdminProtected &&
        auth?.user?.role !== "admin"
    ) {
        return false;
    }

    return true;
},



},
    providers:[],
    

}satisfies NextAuthConfig