export const filters = {
    all: 'All',
    new: 'New',
    old: 'Old',
} as const;

export const sortTypes = {
    all: 'All',
    asc: 'Ascending order',
    desc: 'Descending order',
} as const;

export type DateFilter = keyof typeof filters;       
export type TitleSortOrder = keyof typeof sortTypes;

export type LocationItem = {
    city:string,
    lat:number,
    lng:number,
    country:string
}

export type Product = {
    id: number,
    title:string,
    description: string,
    price:number,
    images:string[],
    stock: number,
    meta: {
        updatedAt:string,
    },
}

export type ProductResponse = {
    products: Product[],
    total:number,
    skip:number,
    limit:number
}


export type ProductWithLocation = Product & {
    location?: LocationItem
}


export type UserResponse = {
    users:{
        id:number,
        address: {
            city: string,
            country:string,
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

export type GetGroceriesParams = {
    limit?: number,
    sortType?: TitleSortOrder,
    search?: string,
    dateFilter?: DateFilter,
}

export type CartItem = ProductWithLocation & {
    quantity:number
}