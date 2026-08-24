"use client"
import { signIn } from "next-auth/react"
import { login } from "../lib/action"
import { registerUser } from "../lib/action"
const signupPage = () => {
   
  return (
    <div>
        <button onClick={()=> login()}>With Google</button>
        <form action={registerUser}>
            <input type="text" name="name"/>
            <input type="email" name="email" id="" />
            <input type="password" name="password" id="" />
            <button type="submit"> signIn </button>
        </form>    
    </div>
  )
}

export default signupPage