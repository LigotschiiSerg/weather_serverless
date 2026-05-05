import React from 'react';

export default function BottomMenu({ activeTab = 'home', onChangeTab }) {
    return (
        <nav className="menu-bar glass-card">
            <button
                type="button"
                className={`menu-bar__item ${activeTab === 'home' ? 'menu-bar__item--active' : ''}`}
                onClick={() => onChangeTab?.('home')}
            >
                Главная
            </button>
            <span className="menu-bar__divider"></span>
            <button
                type="button"
                className={`menu-bar__item ${activeTab === '14-days' ? 'menu-bar__item--active' : ''}`}
                onClick={() => onChangeTab?.('14-days')}
            >
                Прогноз на 14 дней
            </button>
            <span className="menu-bar__divider"></span>
            <button
                type="button"
                className={`menu-bar__item ${activeTab === 'radar-map' ? 'menu-bar__item--active' : ''}`}
                onClick={() => onChangeTab?.('radar-map')}
            >
                Радар осадков
            </button>
        </nav>
    );
}
