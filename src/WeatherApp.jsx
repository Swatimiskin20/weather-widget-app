import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
const [weatherinfo,setweatherinfo]=useState({
    city:"wodnerland",
     feelslike:24.84,
     temp:25.05,
     tempMin:25.05,
     tempMax:25.05,
     humidity:47,
     weather:"haze",

});


let updateinfo=(newinfo)=>{
 setweatherinfo(newinfo);
     
}
    return(
        <>
        <div style= {{ textAlign:"center" }}>

        <h1>weather app by swati</h1>
         <SearchBox updateinfo={updateinfo}/>
            <InfoBox info={weatherinfo}/>
        </div>
     
        </>
    );
}