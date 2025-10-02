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
<p className="dropdown-button text-preset-7 custom">Switch to Metric</p>
<div className="units-dropdown temperature">
<span className="units-option custom">Temperature</span>
<h4 className="text-preset-7 custom">Celsius (°C)</h4>
<h4 className="text-preset-7 selected custom">
Fahrenheit (°F)
<img
className="text-white checkmark-icon"
src='/assets/images/icon-checkmark.svg'
alt="checkmark"
/>
</h4>
</div>
<p className="line"> </p>
<div className="units-dropdown speed">
<span className="units-option">Wind Speed</span>
<h4 className="text-preset-7">km/h</h4>
<h4 className="text-preset-7 selected">
mph
<img
className="text-white checkmark-icon"
src='/assets/images/icon-checkmark.svg'
alt="checkmark"
/>
</h4>
</div>
<p className="line"> </p>
<div className="units-dropdown precipitation">
<span className="units-option">Precipitation</span>
<h4 className="text-preset-7">Millimeters (mm)</h4>
<h4 className="text-preset-7 selected custom">
Inches (in)
<img
className="text-white checkmark-icon"
src='/assets/images/icon-checkmark.svg'
alt="checkmark"
/>
</h4>
</div>
</div>
)}


</>
)
}
