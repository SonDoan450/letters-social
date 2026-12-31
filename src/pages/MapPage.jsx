import { lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../state/AppContext";

// Thu vien Mapbox nang (~680KB): chi tai khi mo trang /map.
const MapView = lazy(() => import("../components/MapView"));

export default function MapPage() {
  const { draftLocation, setDraftLocation } = useApp();
  const navigate = useNavigate();

  return (
    <section className="map-panel">
      <h2>Bản đồ cộng đồng</h2>
      <Suspense fallback={<p className="muted" role="status">Đang tải bản đồ...</p>}>
        <MapView onLocationChange={setDraftLocation} initialLocation={draftLocation} />
      </Suspense>
      {draftLocation ? (
        <>
          <p>Đã chọn: {draftLocation.lat.toFixed(5)}, {draftLocation.lng.toFixed(5)}</p>
          <p className="muted">Vị trí này sẽ được gắn vào bài đăng tiếp theo của bạn.</p>
          <div className="row wrap">
            <button type="button" onClick={() => navigate("/create")}>Đăng bài với vị trí này</button>
            <button type="button" className="btn-ghost" onClick={() => setDraftLocation(null)}>Bỏ vị trí</button>
          </div>
        </>
      ) : (
        <p>Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí.</p>
      )}
    </section>
  );
}
