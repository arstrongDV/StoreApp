import { configureStore } from '@reduxjs/toolkit'
import categoriesSlice from './categories/catrgoriesSlice.js'
import  productsSlice from './products/productsSlice.js'
import { apiSlice } from './api/apiSlice.js'
import userSlice from './user/userSlice.js'

export const store = configureStore({
    reducer: {
        categories: categoriesSlice,
        products: productsSlice,
        user: userSlice,
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getMiddleare) => getMiddleare().concat(apiSlice.middleware),
    devTools: true
})