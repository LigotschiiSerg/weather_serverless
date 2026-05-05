import React from 'react';
import { convertTemperature, getDegreeSymbol } from '../../utils/weather';

export default function DailyForecast({
    days,
    selectedDayIndex,
    onSelectDay,
    temperatureUnit,
}) {
    if (!days.length) return null;

    return (
        <section className="daily-forecast glass-soft" aria-label="Прогноз на 7 дней">
            <div className="daily-forecast__rows">
                {days.map((day, index) => (
                    <button
                        key={day.date}
                        type="button"
                        className={`daily-row ${selectedDayIndex === index ? 'daily-row--active' : ''}`}
                        onClick={() => onSelectDay(index)}
                        aria-pressed={selectedDayIndex === index}
                    >
                        <span className="daily-row__day">{day.shortLabel}</span>
                        <span className="daily-row__icon-wrap">
                            <img className="daily-row__icon" src={day.icon} alt="" aria-hidden="true" />
                        </span>
                        <span className="daily-row__temps">
                            {convertTemperature(day.minTemp, temperatureUnit)}{getDegreeSymbol(temperatureUnit)} / {convertTemperature(day.maxTemp, temperatureUnit)}{getDegreeSymbol(temperatureUnit)}
                        </span>
                        <span className="daily-row__precip">{day.precipitation}%</span>
                    </button>
                ))}
            </div>
        </section>
    );
}
