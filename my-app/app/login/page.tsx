"use client"
import { signIn } from "next-auth/react"
import { login } from "../lib/action"
const loginpage = () => {
    async function handle(fromdata:FormData) {
        const email = fromdata.get("email")
        const password = fromdata.get("password")
        
        
        await signIn("credentials",{
            email,
            password,
            redirectTo:"/home"
        })
    }
  return (
    <div>
        <button onClick={()=> login()}>With Google</button>
        <form action={handle}>
            <input type="email" name="email" id="" />
            <input type="password" name="password" id="" />
            <button type="submit"> signIn </button>
        </form>    
    </div>
  )
}

export default loginpage