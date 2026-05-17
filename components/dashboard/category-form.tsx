"use client"
import {Dialog,DialogContent,DialogHeader,DialogTitle,DialogDescription,
    DialogTrigger} 
from "@/components/ui/dialog"
import { useState } from "react"
import { Button } from "../ui/button"
import { Plus } from "lucide-react"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import { createCategoryAction } from "@/app/actions/categories"
import { useRouter } from "next/navigation"

export function CategoryForm()
{
    const [open,setOpen] = useState(false)
    const router = useRouter()
    //useRouter no geral serve para navegar entre paginas tratando-se de use client
    //porem aqui eu uso ele para dar um refresh na pagina apos criar a categoria
    async function handleCreateCategory(e:React.FormEvent<HTMLFormElement>)
    {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)
        //e.current Target representa o <form>
        //FormData procura dentro do form todos os inputs e e pega os seus names e valores dos names
        const result = await createCategoryAction(formData)

        if (result.success)
        {
            setOpen(false)
            router.refresh()
            return;

            // revalidatePath garante consistência de dados.
            //router.refresh garante atualização de UI.
        }
        else
        {
            console.log(result.error)
        }

    }
    return (
        //open no inicio eh false, ou seja o dialog esta fechado
        // quando eu clicar no DialogTrigger ele seta o open para true.Isso eh automatico do componente Dialog
        //O DialogTrigger eh o botao que abre o dialog, sem ele nao abre o dialog.
        <Dialog open = {open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-brand-primary
                 hover:bg-brand-primary font-semibold">
                    <Plus className="w-5 h-5 mr-2"/>
                    Nova categoria
                </Button>
            </DialogTrigger>

            <DialogContent className="p-6 bg-app-card text-white">
                <DialogHeader>
                    <DialogTitle>
                        Criar nova categoria
                    </DialogTitle>
                    <DialogDescription>
                        Criando nova categoria...
                    </DialogDescription>
                </DialogHeader>

                <form className="space-y-4" 
                onSubmit= {handleCreateCategory}>
                    <div className="space-y-4">
                        <Label htmlFor="category" className="mb-2">
                            Nome da categoria
                        </Label>

                        <Input 
                        id="name"
                        name="name"
                        required
                        placeholder="Digite o nome da categoria"
                        className="border-app-border bg-app-background
                         text-white">
                        </Input>
                    </div>
                    <Button type="submit" className="w-full
                    bg-brand-primary text-white
                     hover:bg-brand-primary">
                        Criar categoria
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )

}