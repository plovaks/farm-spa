import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product, ProductResponse } from "../../types";

export const productApi = createApi({
    reducerPath: 'productApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com/' }),
    endpoints: (builder) => ({
    getGroceries: builder.query<Product[], number | void>({
      query: (limit = 3) => `products/category/groceries?limit=${limit}`,
      transformResponse: (response: ProductResponse) => response.products,
    }),
  }),
})

export const {useGetGroceriesQuery} = productApi;