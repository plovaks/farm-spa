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

export type ProductWithCity =  Product & {
    city:string
}

export type LocationItem = {
    city:string,
    lat:number,
    lng:number
}

export type UserResponse = {
    users:{
        id:number,
        address: {
            city: string,
            coordinates:{
                lat:number,
                lng:number
            }
        }
    }[],
    total:number, 
    skip:number,
    limit:number
}