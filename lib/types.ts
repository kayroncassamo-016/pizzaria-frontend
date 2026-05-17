
export interface User
{
    id:string,
    name:string, 
    email:string,
    role:string
}

export interface Login
{
    auth:
    {
    id:string,
    name:string, 
    email:string,
    role: "STAFF"|"ADMIN",
    token:string
    }
   
}

export interface Category
{
    id:string,
    name:string,
   // created_At:string
}

export interface Product {
  id: string,
  name: string,
  description: string,
  price: number,
  
  banner: string,
  //disabled: boolean;
  category_id: string,
  createdAt: string,
  category: {
    id: string,
    name: string;
  };
}

export interface Items
{
  id: string,
  amount:number,
  product:
  {
    id: string,
    name: string,
    description: string,
    price: number,
    banner: string,
  }
}

export interface Order {
  id: string,
  table:number,
  name?:string,
  status:boolean,// false-producao, true-pronto
  draft:boolean, // true-rascunho, false-finalizado
  createdAt: string,
  Items?: Items[]

}