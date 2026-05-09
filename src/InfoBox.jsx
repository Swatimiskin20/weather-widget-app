import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SevereColdIcon from '@mui/icons-material/SevereCold';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import "./InfoBOX.css";

export default function InfoBox({ info }) {
    const INIT_URL = "https://images.unsplash.com/photo-1680352267694-a7fd4c33d4e1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL = "https://plus.unsplash.com/premium_photo-1671490808715-1135473e2ccb?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const RAIN_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=1024x1024&w=is&k=20&c=U6uwI27fEfgEAl9j_Hz848FgLRidd9Ww0kPCkc0FZB8=";

    const getWeatherImage = () => {
        if (info.humidity > 80) return RAIN_URL;
        return info.temp > 15 ? HOT_URL : COLD_URL;
    };

    const getWeatherIcon = () => {
        if (info.humidity > 80) return <ThunderstormIcon />;
        return info.temp > 15 ? <WbSunnyIcon /> : <SevereColdIcon />;
    };

    return (
        <div className="infobox">
            <h1>Weather Info</h1>
            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    component="img"
                    alt="Weather Condition"
                    height="140"
                    image={getWeatherImage()}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {info.city} {getWeatherIcon()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" component="span">
                        <p>Temperature: {info.temp}&deg;C</p>
                        <p>Humidity: {info.humidity}%</p>
                        <p>Min Temp: {info.tempMin}&deg;C</p>
                        <p>Max Temp: {info.tempMax}&deg;C</p>
                        <p>The weather can be described as <i>{info.weather}</i> and feels like {info.feelslike}&deg;C</p>
                    </Typography>
                </CardContent>
            </Card>
        </div>
        </div>
    );
}


