//Wait for the button to be clicked
document.getElementById('searchButton').addEventListener('click',()=>
{
    //Get the city name from the input box
    const cityName=document.getElementById('cityInput').value;
    const weatherResult=document.getElementById('weatherResult');

    //clear previous results and show loading message
    weatherResult.innerHTML='Loading...';

    //Call our backend
    //This fetch request goes to our Node.js server
    fetch(`http://localhost:8080/get-weather?city=${cityName}`)
    .then(response=>response.json())
    .then(data=>{
        //Check if data contains an error message(sent from backend)
        if(data.message){
            throw new Error(data.message);
        }

        //Buid the icon URL from OpenWeatherMap
        const iconUrl=`http://openweathermap.org/img/wn/${data.icon}@2x.png`;

        //Inject the rseult into the HTML
        weatherResult.innerHTML=`<h2>$[data.city],${data.country}</h2>
        <img src="$[iconUrl]" alt="${data.description}">
        <p class="description">${data.description}</p>
        <p class="temp">${data.temp}°C</p>
        `;
    })
    .catch(error=>{
        //This .catch block wil handle network errors OR errors from our backend
        console.error('Error:',error);
        weatherResult.innerHTML='City not found or error loading data.';

    })
})