import React from 'react';
import { formatVisibility } from '../../utils/weather';

function MetricIcon({ type }) {
    const common = {
        className: 'stats-card__icon-svg',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.9',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
    };

    if (type === 'wind') {
        return (
            <svg {...common}>
                <path d="M3 8h10c2.2 0 4-1.8 4-4" />
                <path d="M3 12h14c2.2 0 4 1.8 4 4" />
                <path d="M3 16h8" />
                <path d="M17 4c1.7 0 3 1.3 3 3s-1.3 3-3 3" />
                <path d="M17 13c1.7 0 3 1.3 3 3s-1.3 3-3 3" />
            </svg>
        );
    }

    if (type === 'humidity') {
        return (
            <svg {...common}>
                <path d="M12 3C9 7.3 6.5 10.1 6.5 13.1A5.5 5.5 0 0 0 12 18.6a5.5 5.5 0 0 0 5.5-5.5C17.5 10.1 15 7.3 12 3Z" />
                <path d="M9.6 13.3a2.7 2.7 0 0 0 2.4 2" />
            </svg>
        );
    }

    if (type === 'pressure') {
        return (
            <svg {...common}>
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 12 15.8 8.5" />
                <path d="M12 7v1.3" />
            </svg>
        );
    }

    return (
        <svg {...common}>
            <path d="M2.8 12s3.3-5.7 9.2-5.7 9.2 5.7 9.2 5.7-3.3 5.7-9.2 5.7S2.8 12 2.8 12Z" />
            <circle cx="12" cy="12" r="2.8" />
        </svg>
    );
}

export default function WeatherStats({ windSpeed, humidity, pressure, visibility }) {
    return (
        <section className="stats-strip" aria-label="Основные показатели погоды">
            <article className="stats-card glass-soft">
                <div className="stats-card__head">
                    <MetricIcon type="wind" />
                    <span>Ветер</span>
                </div>
                <div className="stats-card__divider"></div>
                <div className="stats-card__value">{windSpeed ?? '—'}<span> км/ч</span></div>
            </article>

            <article className="stats-card glass-soft">
                <div className="stats-card__head">
                    <MetricIcon type="humidity" />
                    <span>Влажность</span>
                </div>
                <div className="stats-card__divider"></div>
                <div className="stats-card__value">{humidity ?? '—'}<span>%</span></div>
            </article>

            <article className="stats-card glass-soft">
                <div className="stats-card__head">
                    <MetricIcon type="pressure" />
                    <span>Давление</span>
                </div>
                <div className="stats-card__divider"></div>
                <div className="stats-card__value">{pressure ?? '—'}<span> hPa</span></div>
            </article>

            <article className="stats-card stats-card--visibility glass-soft">
                <div className="stats-card__head">
                    <MetricIcon type="visibility" />
                    <span>Видимость</span>
                </div>
                <div className="stats-card__divider"></div>
                <div className="stats-card__value">{formatVisibility(visibility).split(' ')[0]}<span> км</span></div>
            </article>
        </section>
    );
}
