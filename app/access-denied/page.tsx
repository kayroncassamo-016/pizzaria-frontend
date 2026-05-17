"use client"

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertCircle, HelpCircle, LogOut } from "lucide-react"
import { logoutAction } from "@/app/actions/auth"
import { useRouter } from "next/navigation"

export default function AccessDenied() {
  const router = useRouter()

  return (
    <div className="min-h-screen flex items-center justify-center bg-app-background px-4">
      <Card className="w-full max-w-md bg-app-card text-white shadow-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-destructive/10 p-3 rounded-full">
              <AlertCircle className="w-8 h-8 text-destructive" />
            </div>
          </div>
          <CardTitle className="text-2xl">Acesso Negado</CardTitle>
          <CardDescription className="mt-2">
            Você não possui permissão para acessar o painel de administração.
          </CardDescription>
        </CardHeader>

        <div className="px-6 pb-6 space-y-4">
          <p className="text-sm text-muted-foreground">
            Este painel é restrito apenas para administradores. Se você acredita que isso é um erro, 
            entre em contato com o responsável pela administração do sistema.
          </p>

          <div className="bg-muted p-3 rounded-lg flex gap-2">
            <HelpCircle className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
            <span className="text-xs text-muted-foreground">
              Você será redirecionado em breve para a página inicial.
              
            </span>
          </div>

          <form action={logoutAction} className="pt-2">
            <Button type="submit" variant="destructive" className="w-full gap-2">
              <LogOut className="w-4 h-4" />
              Fazer Logout
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}