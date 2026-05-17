"use client"
import { cn } from "@/lib/utils"
import { ShoppingCart,Package,Tags, LogOut,Menu } from "lucide-react"
import  Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "../ui/button"
import { logoutAction } from "@/app/actions/auth"
import { Sheet,SheetClose,SheetContent,SheetDescription
    ,SheetTitle,SheetFooter,SheetHeader,SheetTrigger
 } from "@/components/ui/sheet"
import { useState } from "react"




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



export function MobileSideBar()
{
    const pathname = usePathname()

    const [open,setOpen] = useState(false)



    return(
        <div className="lg:hidden ">
            
           <header className="sticky top-0 z-50 border-b
            border-app-border bg-app-card ">
                <div className="flex h-16 items-center justify-between px-4">
                    <Sheet open = {open} onOpenChange={setOpen}>
                         <SheetTrigger asChild>
                            <Button variant="ghost" >
                              <Menu className="h-6 w-6"/>
                            </Button>
                        </SheetTrigger> 

                        <SheetContent side="left" className=
    "w-72 bg-app-sidebar border-app-border">
                            <SheetHeader className="border-b border-app-border p-6">
                                <SheetTitle className="text-xl text-white font-bold">
                                    Menu
                                </SheetTitle>
                            </SheetHeader>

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
                            transition-colors duration-300 text-white`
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
                        </SheetContent>
                    </Sheet>

                    <h1 className="text-lg font-bold flex justify-center">
                        Kayron
                        <span className="text-brand-primary">
                            Pizzaria
                        </span>
                    </h1>
                    <div>
                        
                    </div>
                </div>
            </header>
        </div>
    )
}

