import { useState } from "react";

export default function Header() {
    const [showDropdown, setShowDropdown] = useState(false);

    const handleShow = () => {
        setShowDropdown(!showDropdown);
    };

    return (
        <>
            <div className="container">
                <img className="logo" src="/assets/images/logo.svg" alt="logo" />

                <div className="units" onClick={handleShow}>
                    <img src="/assets/images/icon-units.svg" alt="icon-units" />
                    Units
                    <img src="/assets/images/icon-dropdown.svg" alt="icon-dropdown" />
                </div>
            </div>
            {showDropdown && (
                <div className="units-list">
                   <p>Switch to Imperial/Metric</p>
                   <div className="temperature">
                    <span>Temperature</span>
                    <h4>Celsius (°C)</h4>
                    <h4>Fahrenheit (°F)</h4>
                   </div>
                   <hr />
                   <div className="speed">
                    <span>Wind Speed</span>
                    <h4>km/h</h4>
                    <h4>mph</h4>
                   </div>
                   <hr />
                   <div className="precipitation">
                    <span>Precipitation</span>
                    <h4>Millimeters (mm)</h4>
                    <h4>Inches (in)</h4>
                   </div>
                </div>
            )}
        </>
    );
}
