import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios';

export const featchWeather = createAsyncThunk("weather/featchWeather", async () => {

    // lang=ar is the magic part!
    const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=Riyadh&appid=962bab9e5a2032ab00b5537c125029ca&lang=ar&units=metric`

    );
    const temp = Math.round(res.data.main.temp)
    const min = Math.round(res.data.main.temp_min)
    const max = Math.round(res.data.main.temp_max)
    const description = res.data.weather[0].description
    const icon = `https://openweathermap.org/img/wn/${res.data.weather[0].icon}@4x.png`
    // setTemp({ Number: temp, min, max, description, icon })

    return { Number: temp, min, max, description, icon }
})

export const weatherSlice = createSlice({

    name: "weather",
    initialState: {
        result: "empty",
        weather: {},
        isloading: false,
    },
    reducers: {
        weatherChange: (state) => {

            state.result = "change"
        }
    },
    extraReducers: bulder => {
        bulder.addCase(featchWeather.pending, (state) => {

            state.isloading = true
        }).addCase(featchWeather.fulfilled, (state, action) => {
            state.isloading = false
            state.weather = action.payload
        }).addCase(featchWeather.rejected, (state) => {
            state.isloading = false
        })
    }
})

export const { weatherChange } = weatherSlice.actions

export default weatherSlice.reducer