import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios';
import getAuthHeaders from '../../components/utils/getAuthHeaders';

const url= `http://localhost:3000/cart`;

export const getCartItems = createAsyncThunk('/cart', async()=>{
    try{
        const response = await axios.get(url, getAuthHeaders())
        return[...response.data.items]
    }catch (err){
        return err.message;
    }
})

export const syncCartWithServer = createAsyncThunk(
    'cart/syncCartWithServer',
    async (item, { dispatch, rejectWithValue }) => {
      try {
        const response = await axios.post(`${url}/sync`, { items: [{ id: item.id, quantity: item.quantity }] }, getAuthHeaders());
        return response.data;
        console.log("Product added successfully")
      } catch (error) {
        return rejectWithValue(error.response?.data || 'Something went wrong');
      }
    }
);

export const removeCartItems = createAsyncThunk('/remove_cart_item', async(item)=>{
    try{
        const response = await axios.delete(`${url}/${item.id}`, getAuthHeaders())
        return response.data
    } catch(error){
        console.log(error)
    }
})

export const clearCartItems = createAsyncThunk('/clear_cart_item', async(item)=>{
    try{
        const response = await axios.delete(`${url}/clear_all`, getAuthHeaders())
        return response.data
    } catch(error){
        console.log(error)
    }
})



const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: [],
        status: 'idle', // idle, loading, succedded, failed
        error: null
    },
    reducers: {
        addToCart: (state, action) => {
            debugger
            const itemInCart = state.cart.find((item) => item.product.id === action.payload.product.id);
            if (itemInCart) {
                // ✅ Item exists — update quantity
                itemInCart.quantity += action.payload.quantity;
              } else {
                // ✅ Item does not exist — insert it
                state.cart.push({ ...action.payload });
              }
        },

        incrementQuantity: (state, action) => {
            const item = state.cart.find((item) => item.id === action.payload)
            item.quantity++;
        },
        decrementQuantity: (state, action) => {
            const item = state.cart.find((item) => item.id === action.payload);
            if (item.quantity === 1){
                item.quantity = 1
            } else {
                item.quantity--;
            }
        },
        removeItem: (state, action) => {
            const removeItem = state.cart.filter((item)=> item.product.id !== action.payload);
            state.cart = removeItem;
        },

        clearCart: (state, action) => {
            state.cart = []
        },

    },
    extraReducers(builder){
        builder
            .addCase(getCartItems.pending, (state, action) => {
                state.status = 'loading'
            })
            .addCase(getCartItems.fulfilled, (state, action) => {
                state.status = 'succeeded'
                const loadedItems = action.payload
                state.cart = state.cart.concat(loadedItems)
            })
            .addCase(getCartItems.rejected, (state, action) => {
                state.status = 'failed'
                state.error  = action.error.message
            })
    }
});


export const getAllItems = (state) => state.cart.cart
export const getAllItemsStatus = (state) => state.cart.status
export const getAllItemsError = (state) => state.cart.error

export const cartReducer = cartSlice.reducer;
export const {
    addToCart,
    incrementQuantity,
    decrementQuantity,
    removeItem,
    clearCart

} = cartSlice.actions;