const url = "https://api.open-meteo.com/v1/forecast" +
  "?latitude=14.6&longitude=121.0" +
  "&current=temperature_2m,relative_humidity_2m";

const getWeather = async () => {
  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    const data = await res.json();

    const temperature = data.current.temperature_2m;
    const humidity = data.current.relative_humidity_2m;

    console.log("Current weather in Manila");
    console.log(`Temperature: ${temperature} ${data.current_units.temperature_2m}`);
    console.log(`Humidity: ${humidity} ${data.current_units.relative_humidity_2m}`);
  } catch (error) {
    console.log("Sorry, the weather data could not be loaded.");
    console.log("Please check your internet connection and try again.");
    console.log(`Details: ${error.message}`);
  }
};

getWeather();