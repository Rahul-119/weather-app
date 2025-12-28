import { useState } from "react"

export default function WeatherCard(weather) {

    return (
        <div>
            <div className="p-4 outline-0 bg-amber-300 text-black rounded-xl">
                <h1>Temperature: {weather.temp} °C</h1>
                <h2>Condition: {weather.condition}</h2>
                <h2>Humidity: {weather.humidity}%</h2>
                <h2>Wind: {weather.wind} m/s</h2>
            </div>
        </div>
    )
}