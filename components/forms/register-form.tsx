
"use client"

import {Card, CardAction,CardContent,
    CardDescription,CardFooter,CardHeader,CardTitle
} from "@/components/ui/card"

import { useActionState,useEffect } from "react"
import { registerAction } from "@/app/actions/auth"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
 import { useRouter } from "next/navigation"


import Link from "next/link"



export function RegisterForm()
{ 
    
    const [state,formAction,isPending] = useActionState(registerAction,null)
    
    const router = useRouter()
    
    useEffect(() => {
        if(state?.success && state.redirectTo)
        {
             router.replace(state.redirectTo)

        }
    },[state,router])

   
    return (
   
        <Card className="bg-app-card border border-app-border w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-white text-center text-3xl sm:text-4xl font-bold">
                    Kayron
                <span className="text-brand-primary">Pizza</span>
                </CardTitle>
            </CardHeader>

            <CardContent>
                <form className="space-y-4" action={formAction}>
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-white" > 
                            Nome </Label>
                        <Input type="text" id="name" placeholder="
                        Digite o seu nome" required
                        name="name"
                        minLength={3}
                        className="text-white bg-app-card border border-app-border"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-white" > 
                            Email </Label>
                        <Input type="text" id="email" placeholder="
                        Digite o seu email" required

                        name="email"
                       
                        className="text-white bg-app-card border border-app-border"
                        />
                    </div>


                    <div className="space-y-2">
                        <Label htmlFor="password" className="text-white" > 
                            Senha </Label>
                        <Input type="password" id="password" placeholder="
                        Digite a senha" required
                        minLength={3}
                        name="password"
                        className="text-white bg-app-card border border-app-border"
                        />
                    </div>

                    <Button type="submit" className="w-full bg-brand-primary
                     text-white hover:bg-brand-primary cursor-pointer">

                        {isPending? "Criando conta...":"Criar Conta"}
                    </Button>

                    {state?.error  && (
                        <div className="text-sm text-red-500 
                        bg-red-50 p-3 rounded-md">
                            {state.error}
                        </div>
                    )}

                    <p className="text-center text-sm text-gray-100">
                         Ja tem uma conta? {"           "}

                        <Link href ="/login"
                         className="text-brand-primary font-semibold">
                              Faça o Login</Link>

                    </p>
                </form>
            </CardContent>
        </Card>
    )
}
