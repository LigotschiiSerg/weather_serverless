import React from 'react';
import { convertTemperature, getDegreeSymbol } from '../../utils/weather';

export default function FourteenDayForecast({
    days,
    temperatureUnit,
    selectedDayIndex = 0,
    onSelectDay,
}) {
    if (!days.length) return null;

    const firstDay = new Date(days[0].date).getDay();
    const sundayBased = firstDay;
    const mondayBasedOffset = sundayBased === 0 ? 6 : sundayBased - 1;
    const leadingCells = Array.from({ length: mondayBasedOffset }, (_, index) => ({
        type: 'empty',
        key: `lead-${index}`,
    }));

    const dayCells = days.map((day, index) => ({
        type: 'day',
        day,
        index,
        key: day.date,
    }));

    const totalBeforeTrailing = leadingCells.length + dayCells.length;
    const trailingCount = totalBeforeTrailing % 7 === 0 ? 0 : 7 - (totalBeforeTrailing % 7);
    const trailingCells = Array.from({ length: trailingCount }, (_, index) => ({
        type: 'empty',
        key: `trail-${index}`,
    }));

    const cells = [...leadingCells, ...dayCells, ...trailingCells];

    return (
        <section className="forecast14 glass-card">
            <div className="forecast14__grid">
                {cells.map((cell) =>
                    cell.type === 'empty' ? (
                        <div key={cell.key} className="forecast14__cell forecast14__cell--empty" aria-hidden="true"></div>
                    ) : (
                        <button
                            key={cell.key}
                            type="button"
                            className={`forecast14__cell ${selectedDayIndex === cell.index ? 'forecast14__cell--active' : ''}`}
                            onClick={() => onSelectDay?.(cell.index)}
                            aria-pressed={selectedDayIndex === cell.index}
                        >
                            <div className="forecast14__top">
                                <span className={`forecast14__weekday ${cell.day.isWeekend ? 'forecast14__weekday--weekend' : ''}`}>
                                    {cell.day.shortLabel}
                                </span>
                                <span className={`forecast14__date ${cell.day.isWeekend ? 'forecast14__date--weekend' : ''}`}>
                                    {cell.day.dayOfMonth}
                                </span>
                            </div>

                            <div className="forecast14__month">{cell.day.monthLabel}</div>

                            <div className="forecast14__body">
                                <img className="forecast14__icon" src={cell.day.icon} alt="" aria-hidden="true" />
                                <div className="forecast14__temps">
                                    <span className="forecast14__max">
                                        +{convertTemperature(cell.day.maxTemp, temperatureUnit)}{getDegreeSymbol(temperatureUnit)}
                                    </span>
                                    <span className="forecast14__min">
                                        +{convertTemperature(cell.day.minTemp, temperatureUnit)}{getDegreeSymbol(temperatureUnit)}
                                    </span>
                                </div>
                            </div>
                        </button>
                    )
                )}
            </div>
        </section>
    );
}
