import React from 'react';
import Search from '../UI/Search/Search';
import GeoLocationButton from '../UI/GeoLocationButton/GeoLocationButton';
import UnitToggle from '../UI/UnitToggle/UnitToggle';

export default function TopMenu({
    onSelectCity,
    onUseCurrentLocation,
    temperatureUnit,
    onChangeTemperatureUnit,
}) {
    return (
        <header className="top-section">
            <div className="topbar glass-card">
                <div className="brand-block">
                    <img src="/icons/site-logo.png" alt="Погода" className="brand-block__logo" />
                </div>

                <div className="topbar__search">
                    <Search onSelectCity={onSelectCity} />
                </div>

                <div className="topbar__controls">
                    <GeoLocationButton onUseCurrentLocation={onUseCurrentLocation} />
                    <div className="control-divider"></div>
                    <UnitToggle value={temperatureUnit} onChange={onChangeTemperatureUnit} />
                </div>
            </div>
        </header>
    );
}
