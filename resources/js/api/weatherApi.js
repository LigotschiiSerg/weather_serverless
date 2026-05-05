async function requestJson(path) {
    const response = await fetch(path);
    const contentType = response.headers.get('content-type') || '';
    const raw = await response.text();

    let data = {};
    if (contentType.includes('application/json')) {
        try {
            data = raw ? JSON.parse(raw) : {};
        } catch {
            data = {};
        }
    }

    if (!response.ok) {
        throw new Error(data.error || `Ошибка API: ${response.status}`);
    }

    if (!contentType.includes('application/json')) {
        throw new Error('API вернул HTML вместо JSON. Запусти проект командой npm run dev и открой http://localhost:3000.');
    }

    return data;
}

export async function fetchWeatherByCity(cityName) {
    return requestJson(`/api/weather?city=${encodeURIComponent(cityName)}`);
}

export async function fetchWeatherByCoordinates({ latitude, longitude }) {
    const params = new URLSearchParams({
        latitude: String(latitude),
        longitude: String(longitude),
    });

    return requestJson(`/api/weather-by-coordinates?${params.toString()}`);
}

export async function fetchCitySuggestions(query) {
    const data = await requestJson(`/api/cities?query=${encodeURIComponent(query)}`);
    return data.results || [];
}

export async function fetchRadarFrames() {
    return requestJson('/api/maps/radar-frames');
}
