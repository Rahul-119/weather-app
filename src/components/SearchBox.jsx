import { useState } from "react";
import WeatherCard from "./WeatherCard";

export default function SearchBox() {
	const [city, setCity] = useState("");
	const [temp, setTemp] = useState();
	const [condition, setCondition] = useState("N/A");
	const [humidity, setHumidity] = useState();
	const [wind, setWind] = useState();
	const [error, setError] = useState();

	const API = "0bd0d3fbfd845e7340fa8ab8ba1878d0";

	const getWeather = async () => {
		let url = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${API}`;

		try {
            setError(null);
			const response = await fetch(url);
			const data = await response.json();

			console.log(data);
            
            if(data.length === 0) {
                throw new Error("City Not Found");
            }

			const lat = data[0].lat;
			const lon = data[0].lon;

			console.log(lat);
			console.log(lon);

			let weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API}`;

			const weatherResponse = await fetch(weatherURL);

			const weatherData = await weatherResponse.json();

			console.log(weatherData);
			console.log(weatherData.weather[0].main);

			setTemp(Math.round(weatherData.main.temp - 273.15));
			setCondition(weatherData.weather[0].main);
			setHumidity(weatherData.main.humidity);
			setWind(weatherData.wind.speed);

		} catch (error) {
			setError(error.message);
			console.log("Error: ", error.message);

            setTemp(null);
            setCondition(null);
            setHumidity(null);
            setWind(null);
		}
	};

	return (
		<div className="flex justify-center">
			<div className="p-4 m-10 outline-1 bg-slate-300">
				<h1>Weather Tool</h1>
				<input
					type="text"
					name="city"
					id=""
					placeholder="Enter City Name"
					className="outline-1 p-2 m-2 rounded-xl w-70 bg-white"
					value={city}
					onChange={(e) => setCity(e.target.value)}
				/>
				<button
					className="p-2 outline-0 m-2 rounded-xl w-24 bg-blue-500 text-amber-50"
					onClick={getWeather}
				>
					Search
				</button>

				<WeatherCard
					temp={temp}
					condition={condition}
					humid={humidity}
					wind={wind}
				/>
			</div>
		</div>
	);
}
