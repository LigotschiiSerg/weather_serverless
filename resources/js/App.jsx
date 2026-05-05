import React, { useEffect, useMemo, useState } from 'react';

import { fetchWeatherByCity, fetchWeatherByCoordinates } from './api/weatherApi';
import BottomMenu from './components/BottomMenu/BottomMenu';
import DailyForecast from './components/DailyForecast/DailyForecast';
import DayNightRatio from './components/DayNightRatio/DayNightRatio';
import FourteenDayForecast from './components/FourteenDayForecast/FourteenDayForecast';
import ForecastHero from './components/ForecastHero/ForecastHero';
import HourlyForecast from './components/HourlyForecast/HourlyForecast';
import TopMenu from './components/TopMenu/TopMenu';
import WeatherStats from './components/WeatherStats/WeatherStats';
import RadarMap from './components/RadarMap/RadarMap';

import {
    formatHour,
    getDailyForecast,
    getDayNightData,
    getHoursForDate,
    getHourlyCardIcon,
    getHourlyCardTone,
    getWeatherVisual,
    pickRepresentativeHour,
} from './utils/weather';

const App = () => {
    const [selectedCity, setSelectedCity] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loadingWeather, setLoadingWeather] = useState(false);
    const [error, setError] = useState('');
    const [selectedDayIndex, setSelectedDayIndex] = useState(0);
    const [hourlyPage, setHourlyPage] = useState(0);
    const [temperatureUnit, setTemperatureUnit] = useState('C');
    const [activeTab, setActiveTab] = useState('home');
    const fallbackMapCity = { name: 'Фалешты', latitude: 47.57, longitude: 27.71 };

    const resetBeforeWeatherLoad = () => {
        setLoadingWeather(true);
        setError('');
        setWeather(null);
        setSelectedDayIndex(0);
        setHourlyPage(0);
    };

    const applyWeatherResponse = (data) => {
        setSelectedCity(data.city);
        setWeather(data.weather);
        setActiveTab('home');
    };

    const handleSelectCity = async (cityName) => {
        try {
            resetBeforeWeatherLoad();
            const data = await fetchWeatherByCity(cityName);
            applyWeatherResponse(data);
        } catch (err) {
            console.error(err);
            setError(err.message || 'Ошибка при получении погоды');
        } finally {
            setLoadingWeather(false);
        }
    };

    const handleUseCurrentLocation = async ({ latitude, longitude }) => {
        try {
            resetBeforeWeatherLoad();
            const data = await fetchWeatherByCoordinates({ latitude, longitude });
            applyWeatherResponse(data);
        } catch (err) {
            console.error(err);
            setError(err.message || 'Ошибка при получении погоды');
        } finally {
            setLoadingWeather(false);
        }
    };

    const dailyForecast = useMemo(() => getDailyForecast(weather, 14), [weather]);
    const shortForecast = useMemo(() => dailyForecast.slice(0, 7), [dailyForecast]);

    useEffect(() => {
        setSelectedDayIndex(0);
    }, [weather?.daily?.time?.[0]]);

    const normalizedSelectedDayIndex = Math.min(selectedDayIndex, Math.max(dailyForecast.length - 1, 0));
    const selectedDay = dailyForecast[normalizedSelectedDayIndex] || null;
    const selectedDate = selectedDay?.date || weather?.current?.time?.slice(0, 10) || null;
    const mapCity = selectedCity ?? fallbackMapCity;

    const selectedDayHours = useMemo(() => getHoursForDate(weather, selectedDate), [weather, selectedDate]);
    const selectedMoment = useMemo(
        () => pickRepresentativeHour(selectedDayHours, selectedDate, weather?.current?.time),
        [selectedDayHours, selectedDate, weather?.current?.time]
    );

    const currentVisual = useMemo(() => {
        if (selectedMoment) return getWeatherVisual(selectedMoment.weatherCode, selectedMoment.isDay);
        if (selectedDay) return getWeatherVisual(selectedDay.weatherCode, 1);
        return getWeatherVisual(1, 1);
    }, [selectedMoment, selectedDay]);

    const heroDateTime = selectedMoment?.time || (selectedDate ? `${selectedDate}T12:00` : '');

    const hourlyForecast = useMemo(
        () => selectedDayHours.map((item) => ({
            time: item.time,
            displayTime: formatHour(item.time),
            temperature: item.temperature != null ? Math.round(item.temperature) : '—',
            weatherCode: item.weatherCode,
            icon: getHourlyCardIcon(item.weatherCode, item.time),
            tone: getHourlyCardTone(item.weatherCode, item.time),
        })),
        [selectedDayHours]
    );

    const hourlyPageSize = 5;
    const hourlyPageCount = Math.max(1, Math.ceil(hourlyForecast.length / hourlyPageSize));

    useEffect(() => {
        setHourlyPage(0);
    }, [selectedDate]);

    useEffect(() => {
        setHourlyPage((prev) => Math.min(prev, hourlyPageCount - 1));
    }, [hourlyPageCount]);

    const visibleHourlyForecast = useMemo(() => {
        const start = hourlyPage * hourlyPageSize;
        return hourlyForecast.slice(start, start + hourlyPageSize);
    }, [hourlyForecast, hourlyPage]);

    const temperature = selectedMoment?.temperature != null
        ? Math.round(selectedMoment.temperature)
        : (selectedDay?.maxTemp ?? null);
    const feelsLike = selectedMoment?.apparentTemperature != null ? Math.round(selectedMoment.apparentTemperature) : temperature;
    const windSpeed = selectedMoment?.windSpeed != null ? Math.round(selectedMoment.windSpeed) : null;
    const humidity = selectedMoment?.relativeHumidity != null ? Math.round(selectedMoment.relativeHumidity) : null;
    const pressure = selectedMoment?.surfacePressure != null ? Math.round(selectedMoment.surfacePressure) : null;
    const visibility = selectedMoment?.visibility != null ? Math.round(selectedMoment.visibility) : null;
    const dayNightData = useMemo(() => getDayNightData(weather, normalizedSelectedDayIndex), [weather, normalizedSelectedDayIndex]);

    return (
        <div className={`weather-app theme-${currentVisual.accent}`}>
            <div className="weather-shell">
                <TopMenu
                    onSelectCity={handleSelectCity}
                    onUseCurrentLocation={handleUseCurrentLocation}
                    temperatureUnit={temperatureUnit}
                    onChangeTemperatureUnit={setTemperatureUnit}
                />

                <BottomMenu activeTab={activeTab} onChangeTab={setActiveTab} />

                {loadingWeather && <div className="state-banner">Загрузка прогноза...</div>}
                {error && <div className="state-banner error">{error}</div>}

                {activeTab === 'home' && !weather && !loadingWeather && !error && (
                    <section className="empty-state glass-card">
                        <img src="/icons/site-logo.png" alt="Weather icon" className="empty-state__icon" />
                        <div>
                            <h2>Выбери город</h2>
                            <p>Введи название города в поиск сверху, чтобы показать текущую погоду.</p>
                        </div>
                    </section>
                )}

                {activeTab === 'radar-map' ? (
                    <RadarMap
                        latitude={mapCity.latitude}
                        longitude={mapCity.longitude}
                        cityName={mapCity.name}
                    />
                ) : activeTab === '14-days' ? (
                    selectedCity && weather && (
                        <FourteenDayForecast
                            days={dailyForecast}
                            temperatureUnit={temperatureUnit}
                            selectedDayIndex={normalizedSelectedDayIndex}
                            onSelectDay={(index) => {
                                setSelectedDayIndex(index);
                                setActiveTab('home');
                            }}
                        />
                    )
                ) : (
                    selectedCity && weather && (
                        <>
                            <ForecastHero
                                city={selectedCity}
                                currentVisual={currentVisual}
                                temperature={temperature}
                                feelsLike={feelsLike}
                                heroDateTime={heroDateTime}
                                temperatureUnit={temperatureUnit}
                            />

                            <HourlyForecast
                                hours={hourlyForecast}
                                visibleHours={visibleHourlyForecast}
                                page={hourlyPage}
                                pageCount={hourlyPageCount}
                                onPageChange={setHourlyPage}
                                temperatureUnit={temperatureUnit}
                            />

                            <DailyForecast
                            days={shortForecast}
                            selectedDayIndex={Math.min(normalizedSelectedDayIndex, Math.max(shortForecast.length - 1, 0))}
                            onSelectDay={setSelectedDayIndex}
                            temperatureUnit={temperatureUnit}
                        />

                            <WeatherStats
                                windSpeed={windSpeed}
                                humidity={humidity}
                                pressure={pressure}
                                visibility={visibility}
                            />

                            {dayNightData && (
                                <DayNightRatio
                                    dayMinutes={dayNightData.dayMinutes}
                                    nightMinutes={dayNightData.nightMinutes}
                                />
                            )}
                        </>
                    )
                )}
            </div>
        </div>
    );
};

export default App;
