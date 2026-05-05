import React from 'react';
import styles from './UnitToggle.module.css';

export default function UnitToggle({ value = 'C', onChange }) {
    return (
        <div className={styles.wrapper} aria-label="Temperature unit switcher">
            <button
                type="button"
                className={`${styles.button} ${value === 'C' ? styles.active : ''}`}
                onClick={() => onChange?.('C')}
                aria-pressed={value === 'C'}
            >
                °C
            </button>
            <button
                type="button"
                className={`${styles.button} ${value === 'F' ? styles.active : ''}`}
                onClick={() => onChange?.('F')}
                aria-pressed={value === 'F'}
            >
                °F
            </button>
        </div>
    );
}
