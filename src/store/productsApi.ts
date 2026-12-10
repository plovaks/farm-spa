import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse, UserResponse, LocationItem, GetGroceriesParams, DateFilter } from "../../types";

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
    getGroceries: builder.query<Product[], GetGroceriesParams | void>({
      query: ({limit = 3, sortType = 'all', dateFilter= 'all'} = {}) => {
        const params = new URLSearchParams();
        params.set('limit', String(limit));

        if (sortType !== 'all'){
          params.set('sortBy', 'title');
          params.set('order', sortType);
        }

        if (dateFilter === 'new'){
          params.set('modifiedAfter', '2026-08-01T00:00:00Z');
        }else if ( dateFilter === 'old'){
          params.set('modifiedBefore', '2026-08-01T00:00:00Z')
        }

        return `products/category/groceries?${params.toString()}`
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
