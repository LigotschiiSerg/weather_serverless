import React, { useState } from 'react';
import styles from './GeoLocationButton.module.css';

export default function GeoLocationButton({ onUseCurrentLocation }) {
    const [locating, setLocating] = useState(false);

    const handleUseLocation = () => {
        if (!navigator.geolocation || locating) {
            return;
        }

        setLocating(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    await onUseCurrentLocation?.({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    });
                } finally {
                    setLocating(false);
                }
            },
            () => {
                setLocating(false);
                alert('Не удалось определить местоположение. Разреши доступ к геолокации в браузере.');
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    };

    return (
        <button
            type="button"
            className={`${styles.button} ${locating ? styles.loading : ''}`}
            onClick={handleUseLocation}
            aria-label="Определить местоположение"
            title="Определить местоположение"
        >
            <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
                <path d="M12 21s6.5-6.1 6.5-11A6.5 6.5 0 1 0 5.5 10c0 4.9 6.5 11 6.5 11Z" />
                <circle cx="12" cy="10" r="2.9" />
            </svg>
        </button>
    );
}
