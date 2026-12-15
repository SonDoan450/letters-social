function Avatar({ name }) {
  const hue = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 360;
  const initials = name.split(" ").filter(Boolean).slice(-2).map(w => w[0]).join("").toUpperCase();
  return <span className="avatar" style={{ background: `hsl(${hue} 60% 45%)` }}>{initials}</span>;
}
export default Avatar;
