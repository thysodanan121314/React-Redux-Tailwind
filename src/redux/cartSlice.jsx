import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  totalPrice: 0,
  totalQuantity: 0,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const itemIndex = state.products.find((i) => i.id === newItem.id);
      if (itemIndex) {
        itemIndex.quantity++;
        itemIndex.totalPrice += newItem.price;
      } else {
        state.products.push({
          id: newItem.id,
          name: newItem.name,
          text: newItem.text,
          type: newItem.type,
          price: newItem.price,
          quantity: 1,
          image: newItem.image,
          totalPrice: newItem.price,
        });
      }
      state.totalPrice += newItem.price;
      state.totalQuantity++;
    },
    removeFromCart(state, action) {
      const id = action.payload;
      const findItem = state.products.find((i) => i.id === id);

      if (findItem) {
        state.totalPrice -= findItem.price;
        state.totalQuantity -= findItem.quantity;
        state.products = state.products.filter((i) => i.id !== id);
      }
    },
    increment(state,action){
        const id=action.payload;
        const findItem=state.products.find((i)=>i.id===id);
        if(findItem){
            findItem.quantity++;
            findItem.totalPrice+=findItem.price;
            state.totalQuantity++;
            state.totalPrice+=findItem.price
        }
    },
    decrement(state,action){
        const id=action.payload;
        const findItem=state.products.find((i)=>i.id===id);
        if(findItem){
            findItem.quantity--;
            findItem.totalPrice-=findItem.price;
            state.totalQuantity--;
            state.totalPrice-=findItem.price
        }
    }
  },
});
export const { addToCart, removeFromCart,increment,decrement } = cartSlice.actions;
export default cartSlice.reducer;
