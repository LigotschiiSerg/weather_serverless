import React from 'react';
import { convertTemperature, getDegreeSymbol } from '../../utils/weather';

export default function HourlyForecast({
    hours,
    visibleHours,
    page,
    pageCount,
    onPageChange,
    temperatureUnit,
}) {
    if (!hours.length) return null;

    return (
        <section className="hourly-strip" aria-label="Почасовой прогноз">
            <div className="hourly-strip__viewport">
                {pageCount > 1 && (
                    <button
                        type="button"
                        className="hourly-strip__nav hourly-strip__nav--prev"
                        aria-label="Предыдущие часы"
                        onClick={() => onPageChange((page - 1 + pageCount) % pageCount)}
                    >
                        <span></span>
                    </button>
                )}

                <div className="hourly-strip__row">
                    {visibleHours.map((hour, index) => (
                        <article key={hour.time} className={`hour-card hour-card--${hour.tone} ${index === 2 ? 'hour-card--active' : ''}`}>
                            <div className="hour-card__overlay"></div>
                            <div className="hour-card__time">{hour.displayTime}</div>
                            <div className="hour-card__icon-wrap">
                                <img className="hour-card__icon" src={hour.icon} alt="" aria-hidden="true" />
                            </div>
                            <div className="hour-card__temp">
                                {convertTemperature(hour.temperature, temperatureUnit)}{getDegreeSymbol(temperatureUnit)}
                            </div>
                        </article>
                    ))}
                </div>

                {pageCount > 1 && (
                    <button
                        type="button"
                        className="hourly-strip__nav hourly-strip__nav--next"
                        aria-label="Следующие часы"
                        onClick={() => onPageChange((page + 1) % pageCount)}
                    >
                        <span></span>
                    </button>
                )}
            </div>

            {pageCount > 1 && (
                <div className="hourly-strip__dots" aria-label="Страницы почасового прогноза">
                    {Array.from({ length: pageCount }).map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            className={`hourly-strip__dot ${page === index ? 'hourly-strip__dot--active' : ''}`}
                            aria-label={`Показать часы, страница ${index + 1}`}
                            aria-pressed={page === index}
                            onClick={() => onPageChange(index)}
                        ></button>
                    ))}
                </div>
            )}
        </section>
    );
}
