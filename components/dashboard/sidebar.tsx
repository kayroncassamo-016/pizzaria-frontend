"use client"
import { cn } from "@/lib/utils"
import { ShoppingCart,Package,Tags, LogOut } from "lucide-react"
import  Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "../ui/button"
import { logoutAction } from "@/app/actions/auth"

export interface SideBarProps
{
    userName?:string
}

const menuItems = [
    {
        title:"Pedidos",
        href:"/dashboard",
        icon: ShoppingCart,     
    },
    { 
        title:"Produtos",
    href:"/dashboard/products",
        icon: Package,    
    },
    {
        
        title:"Categorias",
        href:"/dashboard/categories",
        icon: Tags,  
    }
]

export function SideBar({userName}:SideBarProps)
{
    const pathname = usePathname()
    return (
        <aside className="hidden lg:flex flex-col  w-64 border-r border-app-border
        bg-app-sidebar">
            {/* Header */}
            <div className="border-b border-app-border p-6">
                <h2 className="text-xl font-bold text-white">
                   
                  Kayron<span className="text-brand-primary">
                 Pizzaria</span> 
                    
                </h2>
                <p className="text-sm text-gray-300 ">
                    Olá, {userName}
                </p>
            </div>

            {/* Menu */}
            <nav className="flex-1 p-4 space-y-4">
                {menuItems.map(item =>
                {
                const Icon = item.icon
                  const isActive = pathname === item.href


                    return (
                    <Link href={item.href} key={item.title}
                className={
             cn(`flex items-center gap-3 px-3 py-2 text-sm rounded-md font-medium
                transition-colors duration-300`
                    , isActive?"bg-brand-primary text-white":"hover:bg-gray-800"
                    )}>
                        <Icon className="w-5 h-5"/>
                        {item.title}
                    </Link>
                        )
                    }
                )}                  
            </nav>

            <div className="border-t border-app-border p-4">
                <form action={logoutAction}>
                    <Button
                    type="submit" 
                    variant="ghost"
                    className=" w-full flex justify-start text-white hover:text-white hover:bg-gray-900">
                        <LogOut className="w-5 h-5"/>
                       Sair
                    </Button>
                </form>
            </div>
        </aside>
    )
}