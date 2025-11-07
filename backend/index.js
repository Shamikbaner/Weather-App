// index.js (Backend)

// Load environment variables from .env file
require('dotenv').config(); 

const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors()); // Allow requests from our frontend

const PORT = 8080;
// Load the API key from the .env file (Now it's safe!)
const API_KEY = process.env.WEATHER_API_KEY; 

// Endpoint for getting weather
app.get('/get-weather', async (req, res) => {
    try {
        // Get the city name from the query (e.g., ?city=mumbai)
        const cityName = req.query.city;
        
        // Call the OpenWeatherMap API
        const response = await axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
        );
        
        // Send only the necessary data to the frontend
        const weatherData = {
            temp: response.data.main.temp,
            description: response.data.weather[0].description,
            icon: response.data.weather[0].icon,
            city: response.data.name,
            country: response.data.sys.country
        };
        
        res.json(weatherData); 
        
    } catch (error) {
        // Handle errors (e.g., city not found)
        console.log(error);
        res.status(500).json({ message: 'Error fetching weather data' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server is running on http://localhost:${PORT}`);
});