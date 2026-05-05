import React, { useState } from 'react';
import { describeSector, formatDuration } from '../../utils/weather';

export default function DayNightRatio({ dayMinutes, nightMinutes }) {
    const [hoveredSegment, setHoveredSegment] = useState(null);
    const total = dayMinutes + nightMinutes;
    const dayAngle = (dayMinutes / total) * 360;

    const cx = 260;
    const cy = 126;
    const r = 78;
    const dayPath = describeSector(cx, cy, r, -90, -90 + dayAngle);
    const nightPath = describeSector(cx, cy, r, -90 + dayAngle, 270);

    const dayFill = hoveredSegment === 'day' ? '#d5ae00' : '#f3c400';
    const nightFill = hoveredSegment === 'night' ? '#0f4f90' : '#165da4';

    return (
        <section className="daynight-card glass-soft" aria-label="Диаграмма дня и ночи">
            <div className="daynight-card__title">Соотношение дня и ночи</div>
            <div className="daynight-card__chart-wrap">
                <div className="daynight-card__canvas">
                    <svg className="daynight-chart" viewBox="0 0 520 250" role="img" aria-label={`Диаграмма: день ${formatDuration(dayMinutes)}, ночь ${formatDuration(nightMinutes)}`}>
                        <defs>
                            <filter id="pieShadow" x="-20%" y="-20%" width="140%" height="140%">
                                <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.22" floodColor="#2f3950" />
                            </filter>
                        </defs>

                        <g filter="url(#pieShadow)">
                            <path
                                className={`daynight-chart__slice ${hoveredSegment === 'day' ? 'is-hovered' : ''}`}
                                d={dayPath}
                                fill={dayFill}
                                stroke="#fff4d2"
                                strokeWidth="1.6"
                                onMouseEnter={() => setHoveredSegment('day')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                            <path
                                className={`daynight-chart__slice ${hoveredSegment === 'night' ? 'is-hovered' : ''}`}
                                d={nightPath}
                                fill={nightFill}
                                stroke="#eef5ff"
                                strokeWidth="1.6"
                                onMouseEnter={() => setHoveredSegment('night')}
                                onMouseLeave={() => setHoveredSegment(null)}
                            />
                        </g>

                        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth="1.6" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
