"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { requiredAdmin } from "@/lib/auth"
import { EyeIcon, RefreshCcw } from "lucide-react"
import { Order } from "@/lib/types"
import { apiClient } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { formatPrice } from "@/lib/format"  
import { OrderModal } from "./order-modal"
// Quando se trata de um componente client, nao pode-se usar 
// async/await diretamente na funcao do componente. se for server component, tudo bem.

interface OrdersProps
{
    token:string
}

export function Orders({token}:OrdersProps)
{
    // const user = await requiredAdmin()
    // console.log(user)

    const [orders,setOrders] = useState<Order[]>([])
    const [loading,setLoading] = useState<boolean>(true)
    const [selectedOrder, setSelectedOrder] = useState<string|null>(null)



    const fetchOrders = async ()=>
    {
        //chamar a api para buscar os pedidos

        try{

            const response = await apiClient<Order[]>("/orders?draft=false",
                {
                    method:"GET",// sem usar nada aqui, o padrao ja e GET
                    cache:"no-store", // para garantir que sempre busque do servidor
                    token:token
                }

        );
               const pendingOrders = response.filter(order => order.status === false);
                setOrders(pendingOrders)
                setLoading(false)
    }

        catch(err)
        {
            setLoading(false)
        }
    }

    useEffect(()=>
    {
      async function loadOrders()
      {
        await fetchOrders()
      }
        loadOrders()
    },[])

    const calculateOrderTotal = (order: Order):number => {
        if (!order.Items) return 0;

        return order.Items.reduce((total, item) => {
            return total + item.amount * item.product.price;
        },0)


    }

   

    return (
    <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">
                        Pedidos 
                    </h1>
                    <p className="text-sm sm:text-base mt-1">Gerencie os pedidos da cozinha</p>
                </div>
                
                <Button 
                onClick={fetchOrders}
                className="bg-brand-primary text-white hover:bg-brand-primary/80">
                    <RefreshCcw className="w-5 h-5"/>
                 Atualizar
                </Button>
            </div>

            {loading? (
                <div >
                  <p className="text-center text-gray-300">Carregando pedidos...</p>
                </div>
            ): orders.length === 0 ?(
                <div>
                  <p className="text-center text-gray-300">Nenhum pedido encontrado.</p>
                </div>
            ):
            (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {orders.map((order)=>(
                        <Card key={order.id} // sempre depois do map, colocar a key.
                        className="bg-app-card border-app-border/10 text-white">
                           <CardHeader>
                             <div className="flex items-center justify-between ">
                              <CardTitle className="text-lg lg:text-xl font-bold">
                                 Mesa {order.table}
                              </CardTitle>
                              <Badge variant="secondary" className="text-xs select-none">
                                Em produção
                              </Badge>
                             </div>
                           </CardHeader>

                           <CardContent className="space-y-3 sm:space-y-4 ">
                                <div>
                                    {order.Items && order.Items.length > 0 &&
                                    (
                                        <div className="space-y-1">
                                            {order.Items.slice(0,2).map((item)=>(
                                               <p key={item.id} className="text-xs sm:text-sm text-gray-300 truncate">
                                                • {item.amount}x {item.product.name}
                                               </p>
                                            ))}
                                        </div>
                                    )}
                                </div>


                                <div className="flex flex-col xl:flex-row 
                                items-center justify-between pt-4 border-t border-app-border gap-4">

                                    <div className="self-start">
                                        <p className="text-sm md:text-base
                                         text-gray-400">
                                            Total
                                        </p>

                                        <p className="text-base lg:text-lg font-bold
                                         text-brand-primary">
                                            {formatPrice(calculateOrderTotal(order))}
                                        </p>
                                    </div>
                                        
                                    <Button
                                    size="sm"
                                    className="bg-brand-primary hover:bg-brand-primary/80
                                     text-white w-full xl:w-auto"
                                        onClick={() => setSelectedOrder(order.id)}>
                                            {/* w-auto faz com que o botão se ajuste ao tamanho do conteúdo */}
                                        <EyeIcon className="w-4 h-4"/>
                                        Ver detalhes
                                    </Button>


                                </div>

                                
                           </CardContent>
                        </Card>
                    ))}

                    
                </div>
            )
        }
        <OrderModal 
        orderId={selectedOrder}
        onClose={async () => {setSelectedOrder(null)
        await fetchOrders ();
    }}
        token={token as string}
        />
    </div>
    )
}


// w-auto:

// ❌ não empurra nada

// ❌ não centraliza

// ❌ não interfere no flex

// ✅ só diz: “não força largura”