import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse, UserResponse, LocationItem, GetGroceriesParams } from "../../types";

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
    getGroceries: builder.query<Product[], GetGroceriesParams | void>({
      query: ({limit = 3, sortType = 'all', search = ''} = {}) => {
        if (sortType === 'all'){
          return `products/category/groceries?limit=${limit}`
        }
        return `products/category/groceries?limit=${limit}&sortBy=title&order=${sortType}`
      },
      transformResponse: (response: ProductResponse) => response.products,
    }),
    getLocations: builder.query<LocationItem[], number | void>({
      query:(limit = 10) => `users?limit=${limit}&select=address`,
      transformResponse: (response: UserResponse) => response.users.map((user) => ({
        city: user.address.city,
        country: user.address.country,
        lat: user.address.coordinates.lat,
        lng: user.address.coordinates.lng
      }))
    }),
})
})

export const {useGetGroceriesQuery, useGetLocationsQuery} = productApi;
