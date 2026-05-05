import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchRadarFrames } from '../../api/weatherApi';

function MapViewUpdater({ center, zoom }) {
    const map = useMap();

    useEffect(() => {
        map.setView(center, zoom);
    }, [map, center, zoom]);

    return null;
}

export default function RadarMap({ latitude, longitude }) {
    const [frames, setFrames] = useState([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let cancelled = false;

        async function loadFrames() {
            try {
                setLoading(true);
                setError('');

                const data = await fetchRadarFrames();
                const list = data.frames || [];
                if (!cancelled) {
                    setFrames(list);
                    setActiveIndex(Math.max(list.length - 1, 0));
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err.message || 'Не удалось загрузить радар');
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        loadFrames();

        return () => {
            cancelled = true;
        };
    }, []);

    const center = useMemo(() => [latitude, longitude], [latitude, longitude]);

    const activeFrame = frames[activeIndex];
    const radarUrl = activeFrame
        ? `/api/maps/radar-tile?z={z}&x={x}&y={y}&path=${encodeURIComponent(activeFrame.path)}`
        : null;

    return (
        <section className="temperature-map-card glass-card">
            <div className="radar-map__legend">
                <div className="radar-map__legendTitle">Интенсивность осадков</div>
                <div className="radar-map__legendScale">
                    <span className="radar-map__legendColor radar-map__legendColor--light"></span>
                    <span className="radar-map__legendColor radar-map__legendColor--moderate"></span>
                    <span className="radar-map__legendColor radar-map__legendColor--strong"></span>
                    <span className="radar-map__legendColor radar-map__legendColor--heavy"></span>
                </div>
                <div className="radar-map__legendLabels">
                    <span>слабые</span>
                    <span>умеренные</span>
                    <span>сильные</span>
                    <span>очень сильные</span>
                </div>
            </div>

            <div className="temperature-map__frame">
                <MapContainer center={center} zoom={7} className="temperature-map" zoomControl={true}>
                    <MapViewUpdater center={center} zoom={7} />

                    <TileLayer
                        url="/api/maps/base-tile?z={z}&x={x}&y={y}"
                        attribution="&copy; OpenStreetMap"
                    />

                    {radarUrl && (
                        <TileLayer
                            url={radarUrl}
                            opacity={0.82}
                            attribution="&copy; RainViewer"
                        />
                    )}
                </MapContainer>

                {loading && <div className="temperature-map__status">Загрузка радара...</div>}
                {error && <div className="temperature-map__status temperature-map__status--error">{error}</div>}
            </div>
        </section>
    );
}
