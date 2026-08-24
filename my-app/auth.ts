import NextAuth from "next-auth";
import { authconfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";
import dbConnect from "./db/dbConnect";
import User from "./model/user";
import bcrypt from "bcryptjs"
import Google from "next-auth/providers/google";
export const {auth , handlers , signIn , signOut} = NextAuth({
    ...authconfig,
    providers:[
        Google,
        Credentials({
            name:"credentials",
            credentials:{
                "email":{label:"email",type:"email"},
                "password":{label:"password",type:"password"}
            },
           async authorize(credentials, request) {
    try {
        await dbConnect();

        const user = await User.findOne({ email: credentials.email });
        if (!user) {
            console.log("AUTH DEBUG: no user found for", credentials.email);
            return null;
        }
        if (!user.password) {
            console.log("AUTH DEBUG: user has no password field (likely OAuth-only account)", credentials.email);
            return null;
        }

        const passwordCorrect = await bcrypt.compare(credentials.password, user.password);
        if (!passwordCorrect) {
            console.log("AUTH DEBUG: password mismatch for", credentials.email);
            return null;
        }

        return {
            id: user._id.toString(),
            email: user.email,
            profilepic: user.profilepic,
            role: user.role
        };
    } catch (err) {
        console.error("AUTH DEBUG: authorize() threw:", err);
        return null;
    }
}
        })


    ],callbacks: {
        ...authconfig.callbacks,
    async signIn({ user, account }) {
   
    if (account?.provider === "google") {
        try {
            await dbConnect()
            const existingUser = await User.findOne({ email: user.email })
            console.log("AUTH DEBUG: existingUser found?", !!existingUser)
            if (!existingUser) {
                const created = await User.create({
                    name: user.name,
                    email: user.email,
                    profilepic: user.image,
                    provider: "google",
                    role: "user"
                })
                console.log("AUTH DEBUG: created google user", created._id)
            }
        } catch (err) {
            console.error("AUTH DEBUG: signIn callback error:", err)
        }
    }
    return true
},
    async jwt({ token, user, account }) {
        await dbConnect()
        const dbUser = await User.findOne({ email: token.email })
        if (dbUser) {
            token.id = dbUser._id.toString()
            token.role = dbUser.role
            token.profilepic = dbUser.profilepic
        }
        return token
    },
    async session({ session, token }) {
        if (session.user) {
            session.user.id = token.id as string
            session.user.role = token.role as string
            session.user.profilepic = token.profilepic as string
        }
        return session
    }
}
})