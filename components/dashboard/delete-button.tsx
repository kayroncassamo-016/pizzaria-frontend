
"use client"

import { Button } from "../ui/button"
import { Trash } from "lucide-react"
import { deleteProductAction } from "@/app/actions/products"
import { useRouter } from "next/navigation"

interface DeleteButtonProductProps {
    productId: string
}

export function DeleteButtonProduct({productId}: DeleteButtonProductProps) {

    const router = useRouter()
   
    async function handleDeleteProduct() {
        const result = await deleteProductAction(productId);

        if(result.success){ 
            router.refresh();
            return;
        }

    }

    return (
        <Button onClick={handleDeleteProduct} variant="destructive">
            <Trash className="w-5 h-5"/>
        </Button>
    )
 
}