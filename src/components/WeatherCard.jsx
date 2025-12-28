export default function WeatherCard({ weather }) {
	return (
		<div>
			<div className="mt-6 p-6 bg-white rounded-2xl text-center shadow-md">
				<h1 className="text-3xl font-bold mb-2">
					Temperature: {weather.temp} °C
				</h1>
				<h2 className="text-xl capitalize text-gray-700 mb-4">
					Condition: {weather.condition}
				</h2>
				<div className="grid grid-cols-2 gap-4 text-gray-800 ">
					<div className="bg-gray-200 p-3 rounded-xl">
						<h2 className="font-semibold">
							Humidity: {weather.humidity}%
						</h2>
					</div>
					<div className="bg-gray-200 p-3 rounded-xl">
						<h2 className="font-semibold">
							Wind: {weather.wind} m/s
						</h2>
					</div>
				</div>
			</div>
		</div>
	);
}
