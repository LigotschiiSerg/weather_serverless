import React from 'react';
import { convertTemperature, formatHeroDate, getDegreeSymbol, getUnitSymbol } from '../../utils/weather';

export default function ForecastHero({
    city,
    currentVisual,
    temperature,
    feelsLike,
    heroDateTime,
    temperatureUnit,
}) {
    return (
        <section className={`hero-card glass-card hero-card--single hero-card--${currentVisual.accent}`}>
            <div className="hero-card__sky"></div>
            <div className="hero-card__clouds hero-card__clouds--left"></div>
            <div className="hero-card__clouds hero-card__clouds--right"></div>
            <div className="hero-card__sun-glow"></div>
            <div className="hero-card__sun-core"></div>
            <div className="hero-card__weather-overlay"></div>

            <div className="hero-card__content">
                <div className="hero-card__summary">
                    <h1>{city?.name}</h1>
                    <div className="hero-card__temp">
                        {convertTemperature(temperature, temperatureUnit)}{getDegreeSymbol(temperatureUnit)}
                    </div>
                    <div className="hero-card__status">{currentVisual.label}</div>
                    <div className="hero-card__feels">
                        Ощущается как: <strong>{convertTemperature(feelsLike, temperatureUnit)}{getUnitSymbol(temperatureUnit)}</strong>
                    </div>
                    <div className="hero-card__divider"></div>
                    <div className="hero-card__time">{formatHeroDate(heroDateTime)}</div>
                </div>
            </div>
        </section>
    );
}
