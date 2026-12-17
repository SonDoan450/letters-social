import { Link } from "react-router-dom";
import Avatar from "./Avatar";
import { useApp } from "../state/AppContext";
import { followingOf } from "../state/selectors";

function UserRow({ name }) {
  const { user, follows, toggleFollow } = useApp();
  const on = followingOf(follows, user).includes(name);
  return (
    <div className="card user-row">
      <Link className="author row" to={`/u/${encodeURIComponent(name)}`}><Avatar name={name} /><strong>{name}</strong></Link>
      {name !== user && (
        <button className={on ? "btn-ghost btn-sm" : "btn-sm"} onClick={() => toggleFollow(name)}>{on ? "Bỏ theo dõi" : "Theo dõi"}</button>
      )}
    </div>
  );
}
export default UserRow;
