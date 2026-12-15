// Reducer thuan khiet: khong goi Date.now()/localStorage o day de de kiem thu.
export function reducer(state, action) {
  const { user } = state;
  const mapPost = (id, fn) => ({
    ...state,
    posts: state.posts.map(p => (p.id === id ? fn(p) : p))
  });

  switch (action.type) {
    case "login":
      return { ...state, user: action.name };
    case "register":
      return { ...state, accounts: [...(state.accounts ?? []), action.account], user: action.account.name };
    case "logout":
      return { ...state, user: null };
    case "add":
      if (!user) return state;
      return {
        ...state,
        posts: [{ id: action.id, author: user, time: action.time, content: action.content, likedBy: [], comments: [] }, ...state.posts]
      };
    case "like":
      if (!user) return state;
      return mapPost(action.id, p => ({
        ...p,
        likedBy: p.likedBy.includes(user) ? p.likedBy.filter(u => u !== user) : [...p.likedBy, user]
      }));
    case "comment":
      if (!user) return state;
      return mapPost(action.id, p => ({
        ...p,
        comments: [...p.comments, { id: action.commentId, author: user, text: action.text }]
      }));
    case "delete":
      return { ...state, posts: state.posts.filter(p => !(p.id === action.id && p.author === user)) };
    default:
      return state;
  }
}
