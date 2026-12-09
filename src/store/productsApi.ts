import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse, ProductWithCity, UserResponse, LocationItem } from "../../types";

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
    getGroceries: builder.query<Product[], number | void>({
      query: (limit = 3) => `products/category/groceries?limit=${limit}`,
      transformResponse: (response: ProductResponse) => response.products,
    }),
    getLocations: builder.query<LocationItem[], number | void>({
      query:(limit = 10) => `users?limit=${limit}&select=address`,
      transformResponse: (response: UserResponse) => response.users.map((user) => ({
        city: user.address.city,
        lat: user.address.coordinates.lat,
        lng: user.address.coordinates.lng
      }))
    }),
})
})

export const {useGetGroceriesQuery, useGetLocationsQuery} = productApi;