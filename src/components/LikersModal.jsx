import { useEffect } from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";

function LikersModal({ names, onClose }) {
  useEffect(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" aria-label="Những người đã thích" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <h3>♥ Những người đã thích ({names.length})</h3>
          <button className="btn-ghost btn-sm" aria-label="Đóng" onClick={onClose}>✕</button>
        </div>
        <div className="modal-list">
          {names.map(n => (
            <Link key={n} className="author row" to={`/u/${encodeURIComponent(n)}`} onClick={onClose}>
              <Avatar name={n} /><strong>{n}</strong>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
export default LikersModal;
