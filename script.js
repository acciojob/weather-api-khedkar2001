document.getElementById("getWeatherBtn").addEventListener("click", getWeather);

async function getWeather() {
  const apiKey = "YOUR_API_KEY"; // 🔑 Replace with your OpenWeatherMap API key
  const city = "London";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Network response was not ok " + response.statusText);
    }

    const data = await response.json();
    const weatherCondition = data.weather[0].main; // Example: "Clouds", "Clear", etc.

    document.getElementById("weatherData").innerText =
      `Current weather in ${city}: ${weatherCondition}`;
  } catch (error) {
    document.getElementById("weatherData").innerText =
      "Error fetching weather data: " + error.message;
  }
}
