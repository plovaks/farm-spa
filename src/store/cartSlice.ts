import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type  {CartItem, ProductWithLocation}  from '../../types';



const initialState:CartItem[] = [];

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers:{
        addToCart: (state, action: PayloadAction<ProductWithLocation>) => {
            const exsistingItem = state.find((item) => item.id === action.payload.id);

            if (exsistingItem){
                if (exsistingItem.quantity < action.payload.stock){
                    exsistingItem.quantity ++;
                }
            }else{
                if (action.payload.stock > 0){
                    state.push({...action.payload, quantity:1})
                }
            }
        }
    }
})

export const {addToCart} = cartSlice.actions;
export default cartSlice.reducer