



const checkWeather = async () => {
    const userInput = document.getElementById('inputSearch').value.trim();
    const showDiv = document.getElementById('show');
    const errorDiv = document.getElementById('error');

    // Clear previous results
    showDiv.innerHTML = '';
    errorDiv.innerHTML = '';
    errorDiv.classList.remove('show');

    if (!userInput) {
        errorDiv.textContent = 'Please enter a city name';
        errorDiv.classList.add('show');
        return;
    }

    try {
        const weather = `https://api.openweathermap.org/data/2.5/weather?q=${userInput}&appid=96c338ffdcff848da44b75c5b9ee1f91`;
        const result = await fetch(weather);

        if (!result.ok) {
            throw new Error('City not found');
        }

        const response = await result.json();
        const finalTemp = response.main.temp;
        const newTemp = Math.floor(Number(finalTemp) - 272);
        const feelsLike = Math.floor(Number(response.main.feels_like) - 272);
        const humidity = response.main.humidity;
        const description = response.weather[0].main;
        const weatherDescription = response.weather[0].description;
        const windSpeed = response.wind.speed;
        const icon = response.weather[0].icon;

        showDiv.innerHTML = `
            <h2>${response.name}, ${response.sys.country}</h2>
            <img src="https://api.openweathermap.org/img/w/${icon}@4x.png" alt="${description}" class="weather-icon">
            <div class="weather-description">${weatherDescription}</div>
            
            <div class="weather-item">
                <span class="weather-item-label">Temperature</span>
                <span class="weather-item-value">${newTemp}°C</span>
            </div>
            <div class="weather-item">
                <span class="weather-item-label">Feels Like</span>
                <span class="weather-item-value">${feelsLike}°C</span>
            </div>
            <div class="weather-item">
                <span class="weather-item-label">Humidity</span>
                <span class="weather-item-value">${humidity}%</span>
            </div>
            <div class="weather-item">
                <span class="weather-item-label">Wind Speed</span>
                <span class="weather-item-value">${windSpeed} m/s</span>
            </div>
            <div class="weather-item">
                <span class="weather-item-label">Date</span>
                <span class="weather-item-value">${new Date().toLocaleDateString()}</span>
            </div>
        `;
        showDiv.classList.add('show');

    } catch (error) {
        errorDiv.textContent = error.message || 'Unable to fetch weather data. Please try again.';
        errorDiv.classList.add('show');
    }
};




//     fetch(weather)
//     .then ((data)=> data.json())

//     .then  ((response)=>{



//     })



// }