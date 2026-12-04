import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    
    initialState: {
        items: []
    },
    
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find((item) => item.card.info.id === action.payload.card.info.id);
            if(existingItem){
                existingItem.quantity++;
            }else{
                state.items.push({...action.payload, quantity: 1})
            }
        },
        
        incrementItems: (state, action) => {
            const existingItems = state.items.find((item) => item.card.info.id === action.payload);
            if(existingItems) existingItems.quantity++;
        },
        
        decrementItems: (state, action) => {
            const existingItems = state.items.find((item) => item.card.info.id === action.payload);
            if(existingItems){
                if(existingItems.quantity > 1){
                    existingItems.quantity--;
                }else{
                    state.items = state.items.filter((item) => item.card.info.id !== action.payload);
                }
            }
        },
        
        removeItem: (state, action) => {
            state.items = state.items.filter((item) => item.card.info.id !== action.payload)
        },
        
        clearCart: (state, action) => {
            state.items.length = 0;
        }
    }
})


export const {addToCart, incrementItems, decrementItems, removeItem, clearCart} = cartSlice.actions;

export default cartSlice.reducer;