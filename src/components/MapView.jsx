import { useEffect, useRef, useState } from 'react';
import * as mapboxgl from 'mapbox-gl/esm';
import 'mapbox-gl/dist/mapbox-gl.css';
import MapboxGeocoder from '@mapbox/mapbox-gl-geocoder';
import '@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

const HCM = [106.7009, 10.7769]; // [longitude, latitude]

function MapView({ onLocationChange, initialLocation }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  // Quay lai trang /map: dat ban do va marker tai diem da chon truoc do (neu co).
  const startRef = useRef(initialLocation ? [initialLocation.lng, initialLocation.lat] : HCM);
  const [mapError, setMapError] = useState('');
  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: startRef.current,
      zoom: 11
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: '#e63946' })
      .setLngLat(startRef.current).addTo(map);
    markerRef.current = marker;

    // Bai 4: tim kiem dia diem (dat SAU khi marker da duoc tao)
    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: 'Tìm địa điểm...'
    });
    map.addControl(geocoder, 'top-left');
    geocoder.on('result', event => {
      const [lng, lat] = event.result.center;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    });

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }
    map.on('click', selectPoint);

    // Token sai / het han: bao ro rang thay vi de ban do trang tron
    function handleError(event) {
      const status = event.error?.status;
      if (status === 401 || status === 403) {
        setMapError('Token Mapbox không hợp lệ hoặc không được phép dùng ở địa chỉ này.');
      }
    }
    map.on('error', handleError);

    return () => {
      map.off('click', selectPoint);
      map.off('error', handleError);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return <p role="alert">Chưa cấu hình VITE_MAPBOX_TOKEN.</p>;
  }
  return (
    <>
      {mapError && <p role="alert" className="error">{mapError}</p>}
      <div ref={containerRef} className="map-container"
        aria-label="Bản đồ chọn vị trí" />
    </>
  );
}
export default MapView;
