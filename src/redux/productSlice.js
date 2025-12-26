import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk('products', async () => {
    const resp = await fetch('https://dummyjson.com/products');
    const respData = await resp.json();
    return respData.products;
})

const initialState = {
    items: [],
    status: 'undefined',
    error: null
}

const productsSlice = createSlice({
    name: 'productsSlice',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.status = 'successful',
                state.items = action.payload;
        })
    }
})

export default productsSlice.reducer