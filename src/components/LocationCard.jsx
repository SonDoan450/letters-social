import { useState } from "react";
import { directionsLink, mapsLink, staticMapUrl } from "../utils/geo";

function LocationCard({ location }) {
  const [imgFailed, setImgFailed] = useState(false);
  const token = import.meta.env.VITE_MAPBOX_TOKEN;
  const src = imgFailed ? null : staticMapUrl(location, token);
  const { lng, lat } = location;

  return (
    <div className="loc-card">
      <a className="loc-map" href={mapsLink(location)} target="_blank" rel="noopener noreferrer"
        aria-label="Mở vị trí đính kèm trên bản đồ">
        {src
          ? <img src={src} alt="Bản đồ vị trí đính kèm" loading="lazy" onError={() => setImgFailed(true)} />
          : <div className="loc-fallback" aria-hidden="true"><span className="loc-pin">📍</span></div>}
        <span className="loc-badge">📍 Có vị trí đính kèm</span>
      </a>
      <div className="loc-info">
        <div className="loc-text">
          <strong>Vị trí đã chọn</strong>
          <span className="muted">{lat.toFixed(5)}, {lng.toFixed(5)}</span>
        </div>
        <div className="loc-actions">
          <a className="loc-btn" href={mapsLink(location)} target="_blank" rel="noopener noreferrer">🗺️ Xem bản đồ</a>
          <a className="loc-btn" href={directionsLink(location)} target="_blank" rel="noopener noreferrer">🧭 Chỉ đường</a>
        </div>
      </div>
    </div>
  );
}
export default LocationCard;
