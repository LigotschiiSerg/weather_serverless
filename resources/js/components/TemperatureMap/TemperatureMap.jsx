import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function TemperatureMapEvents({ onBoundsChange }) {
    useMapEvents({
        moveend(event) {
            const bounds = event.target.getBounds();
            onBoundsChange(bounds);
        },
        zoomend(event) {
            const bounds = event.target.getBounds();
            onBoundsChange(bounds);
        },
    });

    return null;
}

function getTemperatureColor(value, minTemp, maxTemp) {
    if (value == null || minTemp == null || maxTemp == null) {
        return 'rgba(255,255,255,0.08)';
    }

    const range = Math.max(maxTemp - minTemp, 1);
    const t = (value - minTemp) / range;

    if (t < 0.12) return 'rgba(29, 84, 176, 0.40)';
    if (t < 0.25) return 'rgba(47, 126, 210, 0.42)';
    if (t < 0.38) return 'rgba(65, 176, 212, 0.42)';
    if (t < 0.5) return 'rgba(89, 204, 173, 0.42)';
    if (t < 0.62) return 'rgba(173, 217, 98, 0.42)';
    if (t < 0.75) return 'rgba(247, 206, 75, 0.42)';
    if (t < 0.88) return 'rgba(242, 150, 63, 0.44)';
    return 'rgba(224, 83, 55, 0.46)';
}

export default function TemperatureMap({ latitude, longitude, cityName }) {
    const [gridData, setGridData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [boundsQuery, setBoundsQuery] = useState(null);

    useEffect(() => {
        setBoundsQuery({
            north: latitude + 0.28,
            south: latitude - 0.28,
            east: longitude + 0.42,
            west: longitude - 0.42,
        });
    }, [latitude, longitude]);

    useEffect(() => {
        if (!boundsQuery) return;

        let cancelled = false;

        async function loadGrid() {
            try {
                setLoading(true);
                setError('');

                const params = new URLSearchParams({
                    north: String(boundsQuery.north),
                    south: String(boundsQuery.south),
                    east: String(boundsQuery.east),
                    west: String(boundsQuery.west),
                    rows: '10',
                    cols: '14',
                });

                const response = await fetch(`/api/maps/temperature-grid?${params.toString()}`);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Не удалось загрузить температурную карту');
                }

                if (!cancelled) {
                    setGridData(data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || 'Не удалось загрузить температурную карту');
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadGrid();

        return () => {
            cancelled = true;
        };
    }, [boundsQuery]);

    const center = useMemo(() => [latitude, longitude], [latitude, longitude]);

    return (
        <section className="temperature-map-card glass-card">
            <div className="temperature-map__header">
                <div>
                    <h2>Карта температур</h2>
                    <p>{cityName}</p>
                </div>
                {gridData?.minTemperature != null && gridData?.maxTemperature != null && (
                    <div className="temperature-map__legend">
                        <span>{Math.round(gridData.minTemperature)}°</span>
                        <div className="temperature-map__legendBar"></div>
                        <span>{Math.round(gridData.maxTemperature)}°</span>
                    </div>
                )}
            </div>

            <div className="temperature-map__frame">
                <MapContainer
                    center={center}
                    zoom={9}
                    className="temperature-map"
                    zoomControl={true}
                >
                    <TemperatureMapEvents
                        onBoundsChange={(bounds) =>
                            setBoundsQuery({
                                north: bounds.getNorth(),
                                south: bounds.getSouth(),
                                east: bounds.getEast(),
                                west: bounds.getWest(),
                            })
                        }
                    />
                    <TileLayer
                        url="/api/maps/base-tile/{z}/{x}/{y}"
                        attribution="&copy; OpenStreetMap contributors"
                    />
                </MapContainer>

                {gridData && (
                    <div
                        className="temperature-map__overlay"
                        style={{
                            gridTemplateColumns: `repeat(${gridData.cols}, 1fr)`,
                            gridTemplateRows: `repeat(${gridData.rows}, 1fr)`,
                        }}
                    >
                        {gridData.cells.map((cell, index) => (
                            <div
                                key={`${cell.row}-${cell.col}-${index}`}
                                className="temperature-map__cell"
                                style={{
                                    background: getTemperatureColor(
                                        cell.temperature,
                                        gridData.minTemperature,
                                        gridData.maxTemperature
                                    ),
                                }}
                                title={cell.temperature != null ? `${cell.temperature}°C` : '—'}
                            >
                                <span className="temperature-map__cellLabel">
                                    {cell.temperature != null ? `${Math.round(cell.temperature)}°` : ''}
                                </span>
                            </div>
                        ))}
                    </div>
                )}

                {loading && <div className="temperature-map__status">Загрузка температурной сетки...</div>}
                {error && <div className="temperature-map__status temperature-map__status--error">{error}</div>}
            </div>

            <div className="temperature-map__note">
                Карта строится по сетке температур Open-Meteo через Laravel и обновляется при перемещении и масштабе.
            </div>
        </section>
    );
}
