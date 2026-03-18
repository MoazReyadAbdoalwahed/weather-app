import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import './App.css'
import { useEffect, useState } from 'react';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { useSelector, useDispatch } from 'react-redux'
import { weatherChange } from './weatherSlice';
import 'moment/dist/locale/ar';
import CircularProgress from '@mui/material/CircularProgress';
import { featchWeather } from './weatherSlice';
moment.locale();
// let cancelAxios = null

function Weather() {
    const weatherValue = useSelector((state) => {
        return state.weather.result
    })

    const isloading = useSelector((state) => {
        return state.weather.isloading
    })

    const tempValue = useSelector((state) => {
        return state.weather.weather
    })
    const dispatch = useDispatch()

    const [local, setLocal] = useState("ar")
    const { t, i18n } = useTranslation();
    const [dateAndTime, setDateAndTime] = useState("")
    // const [tempValue, setTemp] = useState({

    //     Number: null,
    //     description: "",
    //     min: null,
    //     max: null,
    //     icon: null,
    // })
    function handlelang() {

        if (local === "ar") {
            setLocal("en")
            i18n.changeLanguage("en")
            moment.locale("ar");

        } else {
            setLocal("ar")
            i18n.changeLanguage("ar")
            moment.locale("en");

        }
        setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'))

    }
    const dirction = local === "en" ? "rtl" : "ltr";
    useEffect(() => {
        // dispatch(weatherChange())

        dispatch(featchWeather())
        setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'))
        // const fetchWeather = async () => {
        //     try {
        //         // lang=ar is the magic part!
        //         const res = await axios.get(
        //             `https://api.openweathermap.org/data/2.5/weather?q=Riyadh&appid=962bab9e5a2032ab00b5537c125029ca&lang=ar&units=metric`,
        //             {
        //                 cancelToken: new axios.CancelToken((c) => {

        //                     cancelAxios = c
        //                 })
        //             }
        //         );
        // const temp = Math.round(res.data.main.temp)
        // const min = Math.round(res.data.main.temp_min)
        // const max = Math.round(res.data.main.temp_max)
        // const description = res.data.weather[0].description
        // const icon = `https://openweathermap.org/img/wn/${res.data.weather[0].icon}@4x.png`
        // console.log(res.data)
        // setTemp({ Number: temp, min, max, description, icon })
        // } catch (err) {
        //     console.error(err);
        // }
        // };
        // fetchWeather();

        // return () => {
        //     console.log("cancling")
        //     cancelAxios()
        // }
    }, [dispatch]);
    return (
        <>
            <div dir={dirction} style={{ width: "350px", background: "rgb(255,255,255,50%)", padding: "10px", borderRadius: "20px", boxShadow: "5px 5px 5px #ddd" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }} >

                    <h2 >{t('الرياض')}</h2>
                    <p>{dateAndTime}</p>

                </div>
                <hr />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

                            {isloading ? (<CircularProgress color="success" />) : ("")
                            }
                            <h2 style={{ fontSize: "3rem" }}>{tempValue.Number}</h2>
                            <p><img src={tempValue.icon} alt="weather icon" style={{ width: "80px" }} /></p>
                        </div>
                        <p style={{ marginTop: "-30px" }}>{t(tempValue.description)}</p>
                        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                            <p>{t('الكبري')}: <span>{tempValue.max}</span></p>
                            <p>{t('الصغري')}: <span>{tempValue.min}</span></p>
                        </div>
                    </div>
                    <CloudIcon style={{ fontSize: "150px" }}></CloudIcon>
                </div>
            </div >
            <div style={{
                display: "flex", justifyContent: "start", marginTop: "20px"
            }}>
                <Button onClick={handlelang} variant="text" style={{ color: "white", border: "none" }} className='btn'>{local == "en" ? "Arbic" : "انجليزي"}</Button>
            </div >
        </>
    )
}

export default Weather;