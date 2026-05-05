export const weatherCodeConfig = {
    0: { label: 'Ясно', icon: '/icons/sunny.png', accent: 'sunny' },
    1: { label: 'Преимущественно ясно', icon: '/icons/partly.png', accent: 'sunny' },
    2: { label: 'Переменная облачность', icon: '/icons/partly.png', accent: 'warm' },
    3: { label: 'Пасмурно', icon: '/icons/cloudy.png', accent: 'cool' },
    45: { label: 'Туман', icon: '/icons/cloudy.png', accent: 'cool' },
    48: { label: 'Туман', icon: '/icons/cloudy.png', accent: 'cool' },
    51: { label: 'Морось', icon: '/icons/rainy.png', accent: 'rain' },
    53: { label: 'Дождь', icon: '/icons/rainy.png', accent: 'rain' },
    55: { label: 'Сильный дождь', icon: '/icons/rainy.png', accent: 'rain' },
    56: { label: 'Ледяной дождь', icon: '/icons/storm.png', accent: 'storm' },
    57: { label: 'Ледяной дождь', icon: '/icons/storm.png', accent: 'storm' },
    61: { label: 'Небольшой дождь', icon: '/icons/rainy.png', accent: 'rain' },
    63: { label: 'Дождь', icon: '/icons/rainy.png', accent: 'rain' },
    65: { label: 'Ливень', icon: '/icons/storm.png', accent: 'storm' },
    66: { label: 'Ледяной дождь', icon: '/icons/storm.png', accent: 'storm' },
    67: { label: 'Ледяной дождь', icon: '/icons/storm.png', accent: 'storm' },
    71: { label: 'Снег', icon: '/icons/cloudy.png', accent: 'snow' },
    73: { label: 'Снег', icon: '/icons/cloudy.png', accent: 'snow' },
    75: { label: 'Снегопад', icon: '/icons/cloudy.png', accent: 'snow' },
    77: { label: 'Снежные зёрна', icon: '/icons/cloudy.png', accent: 'snow' },
    80: { label: 'Ливень', icon: '/icons/rainy.png', accent: 'rain' },
    81: { label: 'Сильный ливень', icon: '/icons/storm.png', accent: 'storm' },
    82: { label: 'Очень сильный ливень', icon: '/icons/storm.png', accent: 'storm' },
    85: { label: 'Снег', icon: '/icons/cloudy.png', accent: 'snow' },
    86: { label: 'Сильный снег', icon: '/icons/cloudy.png', accent: 'snow' },
    95: { label: 'Гроза', icon: '/icons/storm.png', accent: 'storm' },
    96: { label: 'Гроза с градом', icon: '/icons/storm.png', accent: 'storm' },
    99: { label: 'Сильная гроза', icon: '/icons/storm.png', accent: 'storm' },
};

export const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
export const weekdaysShort = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
export const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

export function getWeatherVisual(code, isDay = 1) {
    if (!isDay && (code === 0 || code === 1)) {
        return { label: 'Ясная ночь', icon: '/icons/night.png', accent: 'night' };
    }

    return weatherCodeConfig[code] || { label: 'Погода', icon: '/icons/partly.png', accent: 'warm' };
}

export function formatHeroDate(timeString) {
    if (!timeString) return '';
    const date = new Date(timeString);
    const weekday = weekdays[date.getDay()];
    const day = date.getDate();
    const month = months[date.getMonth()];
    const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    return `${weekday}, ${day} ${month}  |  ${time}`;
}

export function formatHour(timeString) {
    const date = new Date(timeString);
    return `${String(date.getHours()).padStart(2, '0')}:00`;
}

export function isDayHour(timeString) {
    const hour = new Date(timeString).getHours();
    return hour >= 6 && hour < 20;
}

export function getHourlyCardIcon(code, timeString) {
    const day = isDayHour(timeString);

    if (!day) return '/hourly-icons/night_icon.png';
    if ([95, 96, 99, 81, 82, 65].includes(code)) return '/hourly-icons/storm_icon.png';
    if ([51, 53, 55, 61, 63, 80].includes(code)) return '/hourly-icons/rain_icon.png';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return '/hourly-icons/snow_icon.png';
    if ([3, 45, 48].includes(code)) return '/hourly-icons/overcast_icon.png';
    if (code === 2 || code === 1) return '/hourly-icons/partly_icon.png';
    return '/hourly-icons/sunny_icon.png';
}

export function getHourlyCardTone(code, timeString) {
    const day = isDayHour(timeString);

    if (!day) return 'night';
    if ([95, 96, 99, 81, 82, 65].includes(code)) return 'storm';
    if ([51, 53, 55, 61, 63, 80].includes(code)) return 'rain';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'snow';
    if ([3, 45, 48].includes(code)) return 'overcast';
    if (code === 2 || code === 1) return 'partly';
    return 'sunny';
}

export function convertTemperature(value, unit) {
    if (value == null || value === '—') return '—';
    const celsius = Number(value);
    if (!Number.isFinite(celsius)) return '—';
    return unit === 'F' ? Math.round((celsius * 9) / 5 + 32) : Math.round(celsius);
}

export function getUnitSymbol(unit) {
    return unit === 'F' ? '°F' : '°C';
}

export function getDegreeSymbol(unit) {
    return unit === 'F' ? '°F' : '°';
}

export function formatVisibility(value) {
    if (value == null) return '—';
    return `${Math.round(value / 1000)} км`;
}

export function getDailyForecast(weather, limit = 7) {
    const times = weather?.daily?.time || [];
    const maxTemps = weather?.daily?.temperature_2m_max || [];
    const minTemps = weather?.daily?.temperature_2m_min || [];
    const precipitation = weather?.daily?.precipitation_probability_max || [];
    const codes = weather?.daily?.weather_code || [];

    return times.slice(0, limit).map((date, index) => {
        const dateObj = new Date(date);
        const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
        const dayOfMonth = dateObj.getDate();
        const monthLabel = index === 0 || dayOfMonth === 1 ? months[dateObj.getMonth()].slice(0, 3) : '';
        return {
            date,
            shortLabel: weekdaysShort[dateObj.getDay()],
            fullLabel: weekdays[dateObj.getDay()],
            isWeekend,
            dayOfMonth,
            monthLabel,
            minTemp: minTemps[index] != null ? Math.round(minTemps[index]) : '—',
            maxTemp: maxTemps[index] != null ? Math.round(maxTemps[index]) : '—',
            precipitation: precipitation[index] != null ? Math.round(precipitation[index]) : 0,
            weatherCode: codes[index],
            icon: getHourlyCardIcon(codes[index], `${date}T12:00`),
        };
    });
}

export function getHoursForDate(weather, dateString) {
    if (!dateString) return [];

    const times = weather?.hourly?.time || [];
    const temps = weather?.hourly?.temperature_2m || [];
    const feels = weather?.hourly?.apparent_temperature || [];
    const humidities = weather?.hourly?.relative_humidity_2m || [];
    const pressures = weather?.hourly?.surface_pressure || [];
    const visibilities = weather?.hourly?.visibility || [];
    const winds = weather?.hourly?.wind_speed_10m || [];
    const codes = weather?.hourly?.weather_code || [];
    const dayFlags = weather?.hourly?.is_day || [];

    return times
        .map((time, index) => ({
            time,
            temperature: temps[index],
            apparentTemperature: feels[index],
            relativeHumidity: humidities[index],
            surfacePressure: pressures[index],
            visibility: visibilities[index],
            windSpeed: winds[index],
            weatherCode: codes[index],
            isDay: dayFlags[index] ?? (isDayHour(time) ? 1 : 0),
        }))
        .filter((item) => item.time.startsWith(dateString));
}

export function pickRepresentativeHour(hours, selectedDate, currentTime) {
    if (!hours.length) return null;

    let targetMinutes = 12 * 60;
    if (currentTime && selectedDate && currentTime.startsWith(selectedDate)) {
        const current = new Date(currentTime);
        targetMinutes = current.getHours() * 60 + current.getMinutes();
    }

    return hours.reduce((best, item) => {
        const date = new Date(item.time);
        const minutes = date.getHours() * 60 + date.getMinutes();
        if (!best) return item;
        const bestDate = new Date(best.time);
        const bestMinutes = bestDate.getHours() * 60 + bestDate.getMinutes();
        return Math.abs(minutes - targetMinutes) < Math.abs(bestMinutes - targetMinutes) ? item : best;
    }, null);
}

export function minutesBetween(start, end) {
    if (!start || !end) return null;
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diff = Math.round((endDate - startDate) / 60000);
    return Number.isFinite(diff) && diff > 0 ? diff : null;
}

export function getDayNightData(weather, dayIndex) {
    const sunrise = weather?.daily?.sunrise?.[dayIndex];
    const sunset = weather?.daily?.sunset?.[dayIndex];
    const dayMinutes = minutesBetween(sunrise, sunset);
    if (dayMinutes == null) return null;
    const nightMinutes = Math.max(0, 24 * 60 - dayMinutes);
    return { dayMinutes, nightMinutes };
}

export function formatDuration(minutes) {
    if (minutes == null) return '—';
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function polarToCartesian(cx, cy, r, angleDeg) {
    const angleRad = (angleDeg - 90) * Math.PI / 180;
    return {
        x: cx + r * Math.cos(angleRad),
        y: cy + r * Math.sin(angleRad),
    };
}

export function describeSector(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';
    return [
        `M ${cx} ${cy}`,
        `L ${start.x} ${start.y}`,
        `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
        'Z',
    ].join(' ');
}
