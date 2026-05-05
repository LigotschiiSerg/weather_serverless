import React, { useEffect, useRef, useState } from 'react';
import { fetchCitySuggestions } from '../../../api/weatherApi';
import styles from './Search.module.css';

export default function Search({ onSelectCity }) {
    const [city, setCity] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    useEffect(() => {
        const query = city.trim();

        if (query.length < 2) {
            setSuggestions([]);
            setOpen(false);
            setLoading(false);
            return;
        }

        setLoading(true);

        const timer = setTimeout(async () => {
            try {
                const nextSuggestions = await fetchCitySuggestions(query);
                setSuggestions(nextSuggestions);
                setOpen(nextSuggestions.length > 0);
            } catch (error) {
                console.error(error);
                setSuggestions([]);
                setOpen(false);
            } finally {
                setLoading(false);
            }
        }, 320);

        return () => clearTimeout(timer);
    }, [city]);

    const handleSelectCity = (item) => {
        const label = `${item.name}${item.country ? `, ${item.country}` : ''}`;
        setCity(label);
        setSuggestions([]);
        setOpen(false);
        onSelectCity?.(item.name);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const query = city.trim();
        if (query.length < 2) return;

        setSuggestions([]);
        setOpen(false);
        onSelectCity?.(query);
    };

    return (
        <form className={styles.wrapper} ref={wrapperRef} onSubmit={handleSubmit}>
            <div className={styles.searchBox}>
                <button type="submit" className={styles.searchButton} aria-label="Найти город">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={styles.icon}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 21l-4.35-4.35m2.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </button>

                <input
                    type="text"
                    placeholder="Search city..."
                    className={styles.input}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    onFocus={() => {
                        if (suggestions.length > 0) setOpen(true);
                    }}
                />
            </div>

            {open && (
                <div className={styles.dropdown}>
                    {loading ? (
                        <div className={styles.item}>Загрузка...</div>
                    ) : suggestions.length > 0 ? (
                        suggestions.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={styles.item}
                                onClick={() => handleSelectCity(item)}
                            >
                                <span className={styles.cityName}>{item.name}</span>
                                <span className={styles.cityMeta}>
                                    {item.admin1 ? `${item.admin1}, ` : ''}
                                    {item.country}
                                </span>
                            </button>
                        ))
                    ) : (
                        <div className={styles.item}>Ничего не найдено</div>
                    )}
                </div>
            )}
        </form>
    );
}
