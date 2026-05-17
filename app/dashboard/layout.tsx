import { SideBar,SideBarProps } from "@/components/dashboard/sidebar"
import { requiredAdmin } from "@/lib/auth"
import { MobileSideBar } from "@/components/dashboard/mobile-sidebar"

export default async function DashboardLayout ({children}:
    {
        children:React.ReactNode
    }
)
{
    const user = await requiredAdmin()
 
    return (
       <div className="flex h-screen overflow-hidden text-white">
        {/* SideBar DeskTop! */}
        <SideBar userName = {user?.name}/>

       <div className="flex flex-1 flex-col overflow-hidden text-white">
            {/* Header Mobile */}
            <MobileSideBar/>
          <main className="flex-1 overflow-y-auto bg-app-background">
            <div className="container max-w-full px-4 py-6">
                {children}
            </div>
          </main>
        </div>
       
       </div>
    )
}





















//h-screen faz com que o elemento <div> ocupe 100%da altura da tela.

// overflow: hidden;
// Função real
// Esconde tudo que ultrapassar os limites do elemento
// o layout eh o mesmo pra todas as page.tsx. O children recebe tanto
// a page.tsx principal e as page.tsx filhas.

//.....................................................................
// overflow-y: auto;
// Função real
// 👉 Permite scroll vertical SOMENTE quando necessário

// Se o conteúdo cabe → ❌ não mostra scrollbar

// Se o conteúdo ultrapassa a altura → ✅ scroll aparece


//container:
// width: 100%;
// margin-left: auto;
// margin-right: auto;

// /* e em telas grandes */
// max-width: 640px;   /* sm */
// max-width: 768px;   /* md */
// max-width: 1024px;  /* lg */
// max-width: 1280px;  /* xl */
// max-width: 1536px;  /* 2xl */

//container max-w-full faz isto:
// width: 100%;
// margin-left: auto;
// margin-right: auto;

// /* e em telas grandes */
// max-width: 100%

