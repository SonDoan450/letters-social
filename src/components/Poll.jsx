import { useApp } from "../state/AppContext";

function Poll({ post, user }) {
  const { vote } = useApp();
  const options = post.poll.options;
  const total = options.reduce((sum, o) => sum + o.votes.length, 0);
  const mine = options.findIndex(o => o.votes.includes(user));

  return (
    <div className="poll" role="group" aria-label="Khảo sát">
      {options.map((o, i) => {
        const pct = total ? Math.round((o.votes.length * 100) / total) : 0;
        return (
          <button type="button" key={i} className={`poll-opt ${mine === i ? "voted" : ""}`}
            aria-pressed={mine === i} onClick={() => vote(post.id, i)}>
            <span className="poll-fill" style={{ width: `${pct}%` }} />
            <span className="poll-text">{mine === i && "✓ "}{o.text}</span>
            <span className="poll-pct">{`${pct}% · ${o.votes.length}`}</span>
          </button>
        );
      })}
      <div className="muted">
        {total} lượt bình chọn{mine >= 0 ? " · bấm lại lựa chọn của bạn để bỏ chọn" : " · hãy chọn một đáp án"}
      </div>
    </div>
  );
}
export default Poll;
