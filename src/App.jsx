import { use, useEffect, useState } from 'react'
import './App.css'



import ClearIcon from './assets/clear.png';
import CloudyIcon from "./assets/cloudy.png";
import SearchIcon from "./assets/search.png";
import DrizzleIcon from "./assets/drizzle.png";
import RainIcon from "./assets/rain.png";
import SnowIcon from "./assets/snow.png";
import HumidityIcon from "./assets/humidity.png";
import WindIcon from "./assets/wind.png";

const WeatherDetails =({icon,temp,city,country,lat,log,hum,wind}) =>{
  return(
    <>
    <div className='image'>
      <img src={icon} alt="img" />
    </div>
    <div className="temp">{temp}'c</div>
    <div className="location">{city}</div>
    <div className="country">{country}</div>
    <div className="cond">
      <div>
        <span className='lat'>
          lattitude
        </span>
        <span>{lat}</span>
      </div>
       <div>
        <span className='log'>
          langitude
        </span>
        <span>{log}</span>
      </div>
    </div>
    <div className="data-container">
      <div className="humidity">
        <img src={HumidityIcon} alt="humidity" />
        <div className="data">
          <div className="humidity-percentage">{hum}%</div>
          <div className="text">humidity</div>
        </div>
      </div>
      <div className="wind">
        <img src={WindIcon} alt="wind" className='w' />
        <div className="data">
          <div className="wind-percentage">{wind}%</div>
          <div className="text">wind</div>
        </div>
      </div>
      
    </div>
    <div className="copyright">
      <p >
        Designed By <span>Bk</span>
      </p>
    </div>
    
    </>
  );
};

function App() {
  const[icon,setIcon]=useState(CloudyIcon);
  const[temp,setTemp]=useState(0);
  const[city,setCity]=useState("chennai");
  const[country,setCountry]=useState("india");
  const[lat,setLat]=useState(0);
  const[log,setLog]=useState(0);
  const[hum,setHum]=useState(0);
  const[wind,setWind]=useState(0);
  const[text,setText]=useState("Chennai");
  const[citynotfound,setCitynotfound]=useState(false);
  const[loading,setLoading]=useState(false);


  const weatherIconMap = {
    "01d":ClearIcon,
    "01n":ClearIcon,
    "02d":CloudyIcon,
    "02n":CloudyIcon,
    "03d":DrizzleIcon,
    "04d":DrizzleIcon,
    "04n":DrizzleIcon,
    "03n":DrizzleIcon,
     "09d":RainIcon,
    "09n":RainIcon,
    "10d":RainIcon,
    "10n":RainIcon,
    "13d":SnowIcon,
    "13n":SnowIcon,
  };
  const search =async()=>{
  let url=`https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=06386425b0c28b1781365372c944fbf1&units=Metric`;
  
  try{
    let res=await fetch(url);
    let data=await res.json();
    console.log(data);
    if(data.cod=="495"){
      console.log("city not found");
      setCitynotfound(true);
      setLoading(false);
      return;
    }

    setHum(data.main.humidity);
    setWind(data.wind.speed);
    setLat(data.coord.lat);
    setLog(data.coord.lon);
    setTemp(data.main.temp);
    setCity(data.name);
    setCountry(data.sys.country);
    const weatherIconcode=data.weather[0].icon;
    setIcon(weatherIconMap[weatherIconcode] || CloudyIcon);
    setCitynotfound(false);


  }catch(error){
    console.error("An error occure:",error.message);
  }finally{
    SetLoading(true);
  }
}
const handleCity=(e)=>{
  setText(e.target.value);
};
const handleKeydown=(e)=>{
  if(e.key==Enter){
    search();
  }
};

useEffect(function(){
  search();
},[]);
  return (
    <>
      <div className='container'>
        <div className='input-container'>
          <input type="text"
          placeholder='enter city name'
          onChange={handleCity}
          value={text}
          onKeyDown={handleKeydown}
          className='cityinput' />
          <div className='searchicon' onClick={()=>search()}>
            <img src={SearchIcon}  alt="" />
          </div>

        </div>
        <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log} hum={hum} wind={wind}/>
      </div>
    </>
  )
}

export default App
