import './DisplayCard.css'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import clearWeather from './weather images/clearWeather.jpg';
import coldWeather from './weather images/coldWeather.jpg';
import hotWeather from './weather images/hotWeather.jpg';
import rainyWeather from './weather images/rainyWeather.jpg';
import LandscapeIcon from '@mui/icons-material/Landscape';
import CloudySnowingIcon from '@mui/icons-material/CloudySnowing';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';

function DisplayCard ({weatherData}) {
    if (weatherData === undefined) return null; 

    let imageURL = clearWeather;
    let weatherIcon = LandscapeIcon;

    if (weatherData.main.temp < 15) imageURL = coldWeather, weatherIcon = AcUnitIcon;
    else if (weatherData.main.temp > 35) imageURL = hotWeather, weatherIcon = SunnyIcon;
    else if (weatherData.main.humidity > 80) imageURL = rainyWeather, weatherIcon = CloudySnowingIcon;

    return (
        <div className='displayCard'>
            <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                component="img"
                alt="weather image"
                height="140"
                image= {imageURL}
            />
            <CardContent>
                <div className='titleBox'>
                    <Typography variant="h5" component="div" style={{marginRight : '5px'}}>
                        {weatherData.name} 
                    </Typography>
                    {imageURL == coldWeather 
                        ? <AcUnitIcon fontSize = 'medium'/>
                        : imageURL == hotWeather 
                        ? <SunnyIcon fontSize = 'medium'/>
                        : imageURL == rainyWeather
                        ? <CloudySnowingIcon fontSize = 'medium'/>
                        : <LandscapeIcon fontSize = 'large'/>
                    }
                </div>
                <Typography variant="body2" sx={{ color: 'text.secondary'}} component = {"span"} >
                    <ul style={{paddingLeft : '20px', width : "250px", backgroundColor : '' }}>
                        <li> Temperature : {weatherData.main.temp} </li>
                        <li> Feels Like : {weatherData.main.feels_like} </li>
                        <li> Weather : {weatherData.weather[0].description} </li>
                        <li> Humidity : {weatherData.main.humidity} </li>
                        <li> Minimum Temperature : {weatherData.main.temp_min} </li>
                        <li> Maximum Temperature : {weatherData.main.temp_max} </li>
                        
                    </ul>
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small">Share</Button>
                <Button size="small">Learn More</Button>
            </CardActions>
            </Card>
        </div>
    );
}

export default DisplayCard;


// haze
// mist
// clouds