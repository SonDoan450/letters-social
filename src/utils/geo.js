const valid = loc =>
  Number.isFinite(loc?.lng) && Number.isFinite(loc?.lat) && Math.abs(loc.lng) <= 180 && Math.abs(loc.lat) <= 90;

// Anh ban do tinh (Mapbox Static Images API) co ghim do tai vi tri. Khong co token / toa do sai -> null.
export function staticMapUrl(location, token, { zoom = 14, width = 640, height = 260 } = {}) {
  if (!token || !valid(location)) return null;
  const { lng, lat } = location;
  return `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-l+e63946(${lng},${lat})/${lng},${lat},${zoom}/${width}x${height}@2x?access_token=${encodeURIComponent(token)}`;
}

export const mapsLink = ({ lng, lat }) => `https://www.google.com/maps?q=${lat},${lng}`;
export const directionsLink = ({ lng, lat }) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
