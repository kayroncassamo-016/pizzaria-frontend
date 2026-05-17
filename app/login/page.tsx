import { LoginForm } from "@/components/forms/login-form"
import { getUser } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function Login ()
{
    const user = await getUser() 
    console.log("USUARIOOOOOOO  -> page.tsx de Login")
    console.log(user)
    if(user)
    {
        redirect("/dashboard")
    }
   

    return (
        <div className="bg-app-background min-h-screen flex items-center
        justify-center px-4 py-8">
           <div className="w-full">
            <LoginForm/>
           </div>
        </div>
    )
}
