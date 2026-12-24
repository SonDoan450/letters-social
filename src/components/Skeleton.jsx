function Skeleton({ count = 2 }) {
  return Array.from({ length: count }, (_, i) => (
    <div key={i} className="card skeleton" aria-hidden="true">
      <div className="sk-row"><span className="sk sk-avatar" /><span className="sk sk-line w40" /></div>
      <span className="sk sk-line" />
      <span className="sk sk-line w80" />
    </div>
  ));
}
export default Skeleton;
