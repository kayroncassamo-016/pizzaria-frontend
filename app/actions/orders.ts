// "use server"
// import { getToken } from "@/lib/auth"
// import { apiClient } from "@/lib/api"
// import { revalidatePath } from "next/cache"

// export async function finishOrderAction(orderId: string) {
//     // Chamar a API para finalizar o pedido

//    "use server"
//     if(!orderId)
//     {
//         return {success:false,error:"Falha ao finalizar o pedido"}
//     }

//     try 
//     {

//     const token = await getToken()
//     const data = {

//         orderId:orderId,
//     }

//     await apiClient(`/order/finish`, {
//         method: "PUT",
//         body: JSON.stringify(data),
//         token: token as string,
        
//     })

//     revalidatePath("/dashboard")
//     return { success: true, error: '', message: "Pedido finalizado com sucesso" }
// }

//     catch (error) 
//     {
//         return { success: false, error: "Falha ao finalizar o pedido" }
//     }   
// }

"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function finishOrderAction(orderId: string) {
  if (!orderId) {
    return { success: false, error: "Falha ao finalizar o pedido" };
  }

  try {
    const token = await getToken();

    if (!token) {
      return { success: false, error: "Falha ao finalizar o pedido" };
    }

    const data = {
      order_id: orderId,
    };

    await apiClient("/order/finish", {
      method: "PUT",
      body: JSON.stringify(data),
      token: token,
    });

    revalidatePath("/dashboard");

    return { success: true, error: "" };
  } catch (err) {
    console.log(err);
    return { success: false, error: "Falha ao finalizar o pedido" };
  }
}
