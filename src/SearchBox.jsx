import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import {useState} from "react"
export default function SearchBox({weather}){
    const API_URL="https://api.openweathermap.org/data/2.5/weather";
    const API_KEY=import.meta.env.VITE_OPENWEATHER_KEY;
    let [city,setCity]=useState("");
    let getWeatherInfo=async ()=>{
        let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}`);
        let jsonResponse= await response.json();
        let result={
            city:city,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        weather(result);
    }

    let handleChange=(event)=>{
        setCity(event.target.value);
    };
    let handleSubmit=(evt)=>{
        evt.preventDefault();
        console.log(city);
        setCity("");
        getWeatherInfo();
    }
    return(
        <div className='SearchBox'>
            <h2>Weather</h2>
                <TextField id="outlined-basic" label="city name" variant="outlined" value={city} onChange={handleChange} required/>
                <br></br>
                <br></br>
                <Button variant="contained" type='submit' onClick={handleSubmit}>Search</Button>
        </div>
    )
}
