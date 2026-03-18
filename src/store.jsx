import { configureStore } from '@reduxjs/toolkit'
import weatherchangeApi from './weatherSlice'
export const store = configureStore({
    reducer: {
        weather: weatherchangeApi
    },
})