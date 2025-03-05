import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
import { BASE_URL } from "../../utils/constanst";

export const createUser = createAsyncThunk("users/createUser", async(payload, thunkAPI) => {
    try{
        const res = await axios.post(`${BASE_URL}/users`, payload)
        return res.data
    }
    catch(err){
        console.log(err)
        return thunkAPI.rejectWithValue(err)
    }
})

export const LoginUser = createAsyncThunk("users/LoginUser", async(payload, thunkAPI) => {
    try{
        const res = await axios.post(`${BASE_URL}/auth/login`, payload)
        const login = await axios(`${BASE_URL}/auth/profile`, {
            headers:{
                "Authorization": `Bearer ${res.data.access_token}`
            }
        })
        return login.data
    }
    catch(err){
        console.log(err)
        return thunkAPI.rejectWithValue(err)
    }
})

export const updateUser = createAsyncThunk("users/updateUser", async(payload, thunkAPI) => {
    try{
        const res = await axios.put(`${BASE_URL}/users/${payload.id}`, payload)
        return res.data
    }
    catch(err){
        console.log(err)
        return thunkAPI.rejectWithValue(err)
    }
})


let addCurrentUser = (state, { payload }) => {
    state.currentUser = payload;
}

const userSlice = createSlice({
    name: 'user',
    initialState: {
        currentUser: null,
        cart: [],
        favorites: [],
        isFavorites: false,
        isLoading: false,
        formType: "signup",
        showForms: false
    },
    reducers: {
        addItemToCart: (state, { payload }) => {
            let newCart = [...state.cart]
            const found = state.cart.find(({ id }) => id === payload.id)

            if(found){
                newCart = newCart.map((item) => {
                    return item.id === payload.id ? {...item, quantity: payload.quantity || item.quantity + 1} : item
                })
            } else{
                newCart.push({ ...payload, quantity: 1 })
            }
            state.cart = newCart;
        },
        removeItemFromCart: (state, {payload}) => {
            state.cart = state.cart.filter(({ id }) => id !== payload.id);
        },
        toggleForm: (state, {payload}) => {
            state.showForms = payload;
        },
        changeFormType: (state, { payload }) => {
            state.formType = payload;
        },
        addItemToFavorites: (state, {payload}) => {
            const found = state.favorites.find(({id}) => id === payload.id)
            if(!found){
                state.favorites.push(payload)
                state.isFavorites = true;
            }
        },
        deleteItemFromFavorites: (state, {payload}) => {
            state.favorites = state.favorites.filter(({id}) => id !== payload.id);
            state.isFavorites = false;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(createUser.fulfilled, addCurrentUser)
        builder.addCase(LoginUser.fulfilled, addCurrentUser)
        builder.addCase(updateUser.fulfilled, addCurrentUser)
    }
})

export const { addItemToCart, toggleForm, changeFormType, removeItemFromCart, addItemToFavorites, deleteItemFromFavorites } = userSlice.actions;

export default userSlice.reducer;