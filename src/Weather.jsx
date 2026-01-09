import { useState } from 'react';
import './Weather.css'
import SearchBox from './SearchBox';
import DisplayCard from './DisplayCard';

function Weather () {
    let [weatherData, setWeatherData] = useState();
    
    let updateWeatherData = (newWeatherData) => {
        setWeatherData(newWeatherData);
    }

    return (
        <div className='weather'>
            <h1 className='heading'> City Weather </h1> <br /> 

            <div className='x'>
                <SearchBox updateWeatherData = {updateWeatherData} />

                <DisplayCard weatherData={weatherData} />
            </div>
        </div>
    );
}

export default Weather;