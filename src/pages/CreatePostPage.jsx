import { Link, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { useApp } from "../state/AppContext";

export default function CreatePostPage() {
  const { user, addPost, draftLocation, setDraftLocation } = useApp();
  const navigate = useNavigate();

  // Form cho POST xong (Promise tra ok/loi) roi moi reset; thanh cong thi ve bang tin.
  async function handleAdd(content, image, topic, poll) {
    const result = await addPost(content, image, topic, poll, draftLocation ?? undefined);
    if (result.ok) {
      setDraftLocation(null);
      navigate("/");
    }
    return result;
  }

  return (
    <section className="narrow">
      <h2>Đăng bài mới</h2>
      {draftLocation ? (
        <div className="loc-chip" role="status">
          <span>📍 Bài đăng sẽ kèm vị trí: {draftLocation.lat.toFixed(5)}, {draftLocation.lng.toFixed(5)}</span>
          <button type="button" className="link-btn" onClick={() => setDraftLocation(null)}>Bỏ vị trí</button>
        </div>
      ) : (
        <p className="muted">Muốn gắn vị trí? <Link to="/map">Chọn vị trí trên bản đồ</Link> rồi quay lại đây.</p>
      )}
      <PostForm user={user} onAdd={handleAdd} />
    </section>
  );
}
