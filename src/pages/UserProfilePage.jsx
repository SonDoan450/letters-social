import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Avatar from "../components/Avatar";
import NewsFeed from "../components/NewsFeed";
import UserRow from "../components/UserRow";
import { useApp } from "../state/AppContext";
import { followersOf, followingOf } from "../state/selectors";
import { useToast } from "../state/Toast";
import { coverOf } from "../utils/color";
import { compressAvatar } from "../utils/image";

function Profile({ name }) {
  const { user, posts, follows, profiles, toggleFollow, setBio, setAvatar, toggleLike, addComment, deletePost, editPost } = useApp();
  const toast = useToast();
  const [tab, setTab] = useState("posts");
  const [editingBio, setEditingBio] = useState(false);
  const [draft, setDraft] = useState("");
  const pinnedId = profiles?.[name]?.pinned;
  const mine = posts.filter(p => p.author === name).sort((a, b) => (b.id === pinnedId) - (a.id === pinnedId));
  const likes = mine.reduce((sum, p) => sum + p.likedBy.length, 0);
  const followers = followersOf(follows, name);
  const following = followingOf(follows, name);
  const isSelf = name === user;
  const isFollowing = followingOf(follows, user).includes(name);
  const bio = profiles?.[name]?.bio;
  const avatar = profiles?.[name]?.avatar;
  const fileRef = useRef(null);
  const handlers = { onLike: toggleLike, onDelete: deletePost, onComment: addComment, onEdit: editPost };

  async function changeAvatar(e) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast("Vui lòng chọn file ảnh");
    try {
      setAvatar(await compressAvatar(file));
      toast("Đã cập nhật ảnh đại diện");
    } catch {
      toast("Không đọc được ảnh này");
    }
  }

  function removeAvatar() {
    setAvatar(null);
    toast("Đã xóa ảnh đại diện");
  }

  function saveBio() {
    setBio(draft);
    setEditingBio(false);
    toast("Đã cập nhật giới thiệu");
  }

  return (
    <div className="narrow">
      <div className="card profile-card">
        <div className="cover" style={{ background: coverOf(name) }} />
        <div className="profile-body">
          <div className="profile-top">
            <Avatar name={name} />
            {isSelf ? (
              <div className="row wrap">
                <input ref={fileRef} type="file" accept="image/*" hidden onChange={changeAvatar} />
                <button className="btn-ghost btn-sm" onClick={() => fileRef.current.click()}>📷 Đổi ảnh đại diện</button>
                {avatar && <button className="btn-ghost btn-sm" onClick={removeAvatar}>Xóa ảnh</button>}
                {!editingBio && <button className="btn-ghost btn-sm" onClick={() => { setDraft(bio ?? ""); setEditingBio(true); }}>Sửa giới thiệu</button>}
              </div>
            ) : (
              <button className={isFollowing ? "btn-ghost" : ""} onClick={() => toggleFollow(name)}>{isFollowing ? "Bỏ theo dõi" : "Theo dõi"}</button>
            )}
          </div>
          <h2>{name}{isSelf && " (bạn)"}</h2>
          {editingBio ? (
            <div>
              <textarea value={draft} onChange={e => setDraft(e.target.value)} maxLength={160} rows={2} placeholder="Giới thiệu ngắn về bạn..." />
              <div className="row">
                <button className="btn-sm" onClick={saveBio}>Lưu giới thiệu</button>
                <button className="btn-ghost btn-sm" onClick={() => setEditingBio(false)}>Hủy</button>
                <span className="muted">{draft.length}/160</span>
              </div>
            </div>
          ) : (
            <p className="bio">{bio || (isSelf ? "Hãy thêm vài dòng giới thiệu về bạn." : "Chưa có giới thiệu.")}</p>
          )}
          <p className="muted">{mine.length} bài viết · {likes} lượt thích nhận được</p>
        </div>
      </div>

      <div className="row wrap tabs">
        <button className={tab === "posts" ? "" : "btn-ghost"} onClick={() => setTab("posts")}>Bài viết ({mine.length})</button>
        <button className={tab === "followers" ? "" : "btn-ghost"} onClick={() => setTab("followers")}>Người theo dõi ({followers.length})</button>
        <button className={tab === "following" ? "" : "btn-ghost"} onClick={() => setTab("following")}>Đang theo dõi ({following.length})</button>
      </div>

      {tab === "posts" && <NewsFeed title={`Bài viết của ${name}`} posts={mine} user={user} {...handlers} />}
      {tab === "followers" && (followers.length ? followers.map(n => <UserRow key={n} name={n} />) : <p className="card muted">Chưa có ai theo dõi.</p>)}
      {tab === "following" && (following.length ? following.map(n => <UserRow key={n} name={n} />) : <p className="card muted">Chưa theo dõi ai.</p>)}
      <Link to="/">← Về bảng tin</Link>
    </div>
  );
}

// key={name}: doi sang ho so khac thi reset tab / che do sua.
function UserProfilePage() {
  const { name } = useParams();
  return <Profile key={name} name={name} />;
}
export default UserProfilePage;
