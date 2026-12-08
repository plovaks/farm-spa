export type Product = {
    id: number,
    title:string,
    description: string,
    price:number,
    images:string[]
}

export type ProductResponse = {
    products: Product[],
    total:number,
    skip:number,
    limit:number
}