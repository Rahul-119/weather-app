import { useState } from "react";
import WeatherCard from "./WeatherCard";

export default function SearchBox() {
	const [city, setCity] = useState("");
	const [weather, setWeather] = useState(null);
	const [error, setError] = useState(null);

	const API = import.meta.env.VITE_API;
    
	const getWeather = async () => {
		let url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${API}`;

		try {
			setError(null);

			const response = await fetch(url);
			const data = await response.json();

			if (data.length === 0) {
				throw new Error("City Not Found");
			}

			const lat = data[0].lat;
			const lon = data[0].lon;

			let weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API}`;
			const weatherResponse = await fetch(weatherURL);
			const weatherData = await weatherResponse.json();

			setWeather({
				temp: Math.round(weatherData.main.temp - 273.15),
				condition: weatherData.weather[0].main,
				humidity: weatherData.main.humidity,
				wind: weatherData.wind.speed,
			});
		} catch (error) {
			setError(error.message || "Something went wrong");
			setWeather(null);
		}
	};

	return (
		<div className="min-h-screen flex items-start justify-center bg-linear-to-br from-sky-100 to-blue-200">
			<div className="w-full max-w-md p-6 md:p-8 mt-16 bg-slate-100 rounded-2xl shadow-xl">
				<h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
					Weather Tool
				</h1>
				<input
					type="text"
					name="city"
					id=""
					placeholder="Enter City Name"
					className="p-3 mb-4 rounded-xl w-full bg-white border focus:outline-none focus:ring-2 focus:ring-blue-400"
					value={city}
					onChange={(e) => setCity(e.target.value)}
				/>
				<button
					className="p-3 w-full rounded-xl bg-blue-500 hover:bg-blue-600 active:scale-95 text-white font-semibold transition"
					onClick={getWeather}
				>
					Search
				</button>
				{!weather && !error && (
					<p className="mt-8 text-gray-600 text-center text-sm">
						🌤️ Search for a city to see the weather
					</p>
				)}

				{error && (
					<div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-center">
						❌ {error}
					</div>
				)}
				{weather && <WeatherCard weather={weather} />}
			</div>
		</div>
	);
}
