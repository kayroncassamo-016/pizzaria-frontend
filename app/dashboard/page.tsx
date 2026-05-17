

import { Button } from "@/components/ui/button"
import { getToken, requiredAdmin } from "@/lib/auth"
import { RefreshCcw } from "lucide-react"
import { Order } from "@/lib/types"
import { apiClient } from "@/lib/api"
import { Orders } from "@/components/dashboard/orders"


// Quando se trata de um componente client, nao pode-se usar 
// async/await diretamente na funcao do componente. se for server component, tudo bem.
export default async function Dashboard()
{
  const token = await getToken()

    return (
        <Orders token={token as string}/>
    )
    //Um server component pode chamar e renderizar 
    // um client component normalmente.
}
   