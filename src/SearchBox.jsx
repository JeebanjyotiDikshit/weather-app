import { useState } from 'react';
import './SearchBox.css'
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';


function SearchBox ({updateWeatherData}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState("");
    let URL = 'https://api.openweathermap.org/data/2.5/weather?q=' + city + '&units=metric&appid=07ee7f17e0bd8fa4e3d86b1e9d4729db';

    let updateCity = (e) => {
        setCity(e.target.value);
        setError('');
    }

    let apiCall = async (e) => {
        e.preventDefault();
        console.log(URL);
        try{
            let response = await fetch(URL);
            if (!response.ok){
                throw new Error('No such City in our API!');
            }
            let JSONresponse = await response.json();
            console.log(JSONresponse);
            updateWeatherData(JSONresponse);
            console.log(JSONresponse.main.temp);
        } catch (error) {
            console.error(error.message);
            setError(error.message);
        }
    }


    return (
        <div className='searchBox'>
            <form className='searchBox'>
                <TextField 
                    id="city" 
                    label="Enter City Name" 
                    variant="outlined" 
                    onChange={updateCity}
                    required
                /> <br />

                <Button 
                    variant="contained" 
                    onClick={apiCall} 
                    size="small"
                    type='submit'
                > Show Weather </Button> <br />

                {error && <h3 className='errorMessage' style={{color : "red"}}> {error} </h3>}
            </form>
        </div>
    );
}

export default SearchBox;