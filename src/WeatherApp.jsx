import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
export default function WeatherApp(){
    let [weatherInfo,setWeatherInfo] =useState({});
    let weather=(info)=>{
        setWeatherInfo(info);
    }
    return(
        <>
            <h2>Weather App</h2>
            <SearchBox weather={weather}/>
            <InfoBox weatherInfo={weatherInfo}/>
        </>
    )
}