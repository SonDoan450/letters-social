import { useApp } from "../state/AppContext";
import { hueOf } from "../utils/color";

function Avatar({ name }) {
  const src = useApp()?.profiles?.[name]?.avatar;
  if (src) return <span className="avatar avatar-img"><img src={src} alt={name} /></span>;
  const initials = name.split(" ").filter(Boolean).slice(-2).map(w => w[0]).join("").toUpperCase();
  return <span className="avatar" style={{ background: `hsl(${hueOf(name)} 60% 45%)` }}>{initials}</span>;
}
export default Avatar;
