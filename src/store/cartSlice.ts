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
        },
        incrementQuantity: (state, action:PayloadAction<number>) => {

            const item = state.find((item) => item.id === action.payload);
            if (item && item.quantity < item.stock){
                item.quantity+=1
            }

        },
        decrementQuantity: (state, action: PayloadAction<number>) => {
            const item = state.find((item) => item.id === action.payload);

            if (!item) return;

            if (item.quantity > 1) {
                item.quantity -= 1;
            } else {
                return state.filter((i) => i.id !== action.payload);
            }


        }
    }
})

export const {addToCart, incrementQuantity, decrementQuantity} = cartSlice.actions;
export default cartSlice.reducer