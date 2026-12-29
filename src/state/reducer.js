// Khao sat: 2-4 lua chon (moi lua chon toi da 60 ky tu), moi tai khoan chi chon mot lua chon.
function pollOf(raw) {
  const options = (raw ?? []).map(t => String(t).trim().slice(0, 60)).filter(Boolean).slice(0, 4);
  return options.length >= 2 ? { poll: { options: options.map(text => ({ text, votes: [] })) } } : {};
}

// Vi tri dinh kem: chi nhan toa do hop le {lng, lat} (so huu han, trong khoang cho phep).
function locationOf(raw) {
  const { lng, lat } = raw ?? {};
  const ok = Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90;
  return ok ? { location: { lng, lat } } : {};
}

// Reducer thuan khiet: id/thoi gian do noi goi (dispatch) cung cap.
export function reducer(state, action) {
  const { user } = state;
  const notifications = state.notifications ?? [];
  const mapPost = (id, fn) => ({ ...state, posts: state.posts.map(p => (p.id === id ? fn(p) : p)) });
  const isAccount = name => (state.accounts ?? []).some(a => a.name === name);
  // Chi gui thong bao cho tai khoan that, va khong tu bao cho chinh minh.
  const add = (list, to, type, postId, n = 0) =>
    !to || to === user || !isAccount(to)
      ? list
      : [{ id: action.nid + n / 1000, to, from: user, type, postId, read: false }, ...list];
  const notify = (to, type, postId) => add(notifications, to, type, postId);
  const mapComment = (post, commentId, fn) => ({ ...post, comments: post.comments.map(c => (c.id === commentId ? fn(c) : c)) });

  switch (action.type) {
    case "login":
      return { ...state, user: action.name, remember: action.remember !== false };
    case "register":
      return { ...state, accounts: [...(state.accounts ?? []), action.account], user: action.account.name, remember: action.remember !== false };
    case "logout":
      return { ...state, user: null };
    case "add":
      if (!user) return state;
      return {
        ...state,
        posts: [{
          id: action.id, author: user, time: action.time, content: action.content, topic: action.topic ?? "Chia sẻ",
          ...(action.image ? { image: action.image } : {}), ...pollOf(action.poll), ...locationOf(action.location), likedBy: [], comments: []
        }, ...state.posts]
      };
    case "edit": {
      const content = action.content.trim();
      return mapPost(action.id, p => (p.author === user && content ? { ...p, content, edited: true } : p));
    }
    case "like": {
      if (!user) return state;
      const target = state.posts.find(p => p.id === action.id);
      if (!target) return state;
      const liked = target.likedBy.includes(user);
      return {
        ...mapPost(action.id, p => ({
          ...p, likedBy: liked ? p.likedBy.filter(u => u !== user) : [...p.likedBy, user]
        })),
        notifications: liked ? notifications : notify(target.author, "like", action.id)
      };
    }
    case "comment": {
      if (!user) return state;
      const target = state.posts.find(p => p.id === action.id);
      if (!target) return state;
      // Tra loi: luon gan vao binh luan goc (1 cap long nhau), ghi nho nguoi duoc tra loi.
      const repliedTo = action.replyToId ? target.comments.find(c => c.id === action.replyToId) : null;
      const comment = {
        id: action.commentId, author: user, text: action.text,
        ...(repliedTo ? { parentId: repliedTo.parentId ?? repliedTo.id, replyTo: repliedTo.author } : {})
      };
      let list = notifications;
      if (repliedTo) {
        list = add(list, repliedTo.author, "reply", action.id, 0);
        if (target.author !== repliedTo.author) list = add(list, target.author, "comment", action.id, 1);
      } else {
        list = add(list, target.author, "comment", action.id, 0);
      }
      return { ...mapPost(action.id, p => ({ ...p, comments: [...p.comments, comment] })), notifications: list };
    }
    case "likeComment": {
      if (!user) return state;
      const target = state.posts.find(p => p.id === action.id);
      const comment = target?.comments.find(c => c.id === action.commentId);
      if (!comment) return state;
      const liked = (comment.likedBy ?? []).includes(user);
      return {
        ...mapPost(action.id, p => mapComment(p, action.commentId, c => ({
          ...c, likedBy: liked ? c.likedBy.filter(u => u !== user) : [...(c.likedBy ?? []), user]
        }))),
        notifications: liked ? notifications : notify(comment.author, "commentLike", action.id)
      };
    }
    case "editComment": {
      const text = action.text.trim();
      return mapPost(action.id, p => mapComment(p, action.commentId, c =>
        c.author === user && text ? { ...c, text, edited: true } : c));
    }
    case "deleteComment":
      // Nguoi viet binh luan hoac chu bai viet deu xoa duoc; xoa binh luan goc thi xoa luon cac tra loi.
      return mapPost(action.id, p => {
        const c = p.comments.find(x => x.id === action.commentId);
        if (!c || !user || !(c.author === user || p.author === user)) return p;
        return { ...p, comments: p.comments.filter(x => x.id !== c.id && x.parentId !== c.id) };
      });
    case "delete":
      return { ...state, posts: state.posts.filter(p => !(p.id === action.id && p.author === user)) };
    case "follow": {
      if (!user || action.name === user) return state;
      const list = state.follows?.[user] ?? [];
      const following = list.includes(action.name);
      return {
        ...state,
        follows: { ...(state.follows ?? {}), [user]: following ? list.filter(n => n !== action.name) : [...list, action.name] },
        notifications: following ? notifications : notify(action.name, "follow")
      };
    }
    case "save": {
      if (!user) return state;
      const list = state.saved?.[user] ?? [];
      return {
        ...state,
        saved: { ...(state.saved ?? {}), [user]: list.includes(action.id) ? list.filter(i => i !== action.id) : [action.id, ...list] }
      };
    }
    case "bio":
      if (!user) return state;
      return {
        ...state,
        profiles: { ...(state.profiles ?? {}), [user]: { ...(state.profiles?.[user] ?? {}), bio: action.bio.trim().slice(0, 160) } }
      };
    case "avatar": {
      if (!user) return state;
      const profile = { ...(state.profiles?.[user] ?? {}) };
      if (action.avatar === null) delete profile.avatar;
      else if (typeof action.avatar === "string" && action.avatar.startsWith("data:image/")) profile.avatar = action.avatar;
      else return state;
      return { ...state, profiles: { ...(state.profiles ?? {}), [user]: profile } };
    }
    case "mergeApi": {
      // Bo sung bai API vao cuoi danh sach, bo qua bai da co (tai lai khong bi trung).
      const have = new Set(state.posts.map(p => p.id));
      const fresh = action.posts.filter(p => !have.has(p.id));
      return fresh.length ? { ...state, posts: [...state.posts, ...fresh] } : state;
    }
    case "vote": {
      if (!user) return state;
      return mapPost(action.id, p => {
        const options = p.poll?.options;
        if (!options || action.index < 0 || action.index >= options.length) return p;
        const already = options[action.index].votes.includes(user); // bam lai lua chon cua minh = bo chon
        return {
          ...p,
          poll: {
            options: options.map((o, i) => {
              const others = o.votes.filter(u => u !== user);
              return { ...o, votes: i === action.index && !already ? [...others, user] : others };
            })
          }
        };
      });
    }
    case "pin": {
      // Moi nguoi ghim duoc 1 bai CUA MINH tren ho so; bam lai de bo ghim.
      const target = state.posts.find(p => p.id === action.id);
      if (!user || !target || target.author !== user) return state;
      const profile = { ...(state.profiles?.[user] ?? {}) };
      if (profile.pinned === action.id) delete profile.pinned;
      else profile.pinned = action.id;
      return { ...state, profiles: { ...(state.profiles ?? {}), [user]: profile } };
    }
    case "markRead":
      return { ...state, notifications: notifications.map(n => (n.to === user ? { ...n, read: true } : n)) };
    default:
      return state;
  }
}
