import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import { initialPosts } from "../data/posts";
import { reducer } from "./reducer";
import { checkPassword, createAccount, nameKey, validateRegistration } from "../auth/auth";
import { rememberSession, sessionExpired } from "../auth/session";

const KEY = "ls:state";
const AppContext = createContext(null);
const uid = () => Date.now() + Math.random();
// Ten cua cac tac gia bai mau: khong cho dang ky de tranh gia mao.
const SEED_AUTHORS = new Set(initialPosts.map(p => nameKey(p.author)));

function load() {
  const fresh = { user: null, posts: initialPosts, accounts: [], follows: {}, notifications: [], saved: {}, profiles: {} };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = { ...fresh, ...JSON.parse(raw) };
      if (sessionExpired(saved)) saved.user = null; // dang nhap khong ghi nho: het phien khi dong trinh duyet
      return saved;
    }
  } catch { /* du lieu hong -> dung du lieu mau */ }
  return fresh;
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, load);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* bo qua */ }
  }, [state]);

  useEffect(() => {
    document.title = `Letters Social - ${state.posts.length} bài viết`;
  }, [state.posts.length]);

  const actions = useMemo(() => ({
    async register(name, password, confirm, remember = true) {
      const error = validateRegistration(name, password, confirm);
      if (error) return { ok: false, error };
      const key = nameKey(name);
      if (SEED_AUTHORS.has(key) || stateRef.current.accounts.some(a => a.key === key)) {
        return { ok: false, error: "Tên này đã có người sử dụng." };
      }
      const account = await createAccount(name, password);
      rememberSession(remember, account.name);
      dispatch({ type: "register", account, remember });
      return { ok: true };
    },
    async login(name, password, remember = true) {
      const account = stateRef.current.accounts.find(a => a.key === nameKey(name));
      if (!account || !(await checkPassword(account, password))) {
        return { ok: false, error: "Tên hoặc mật khẩu không đúng." };
      }
      rememberSession(remember, account.name);
      dispatch({ type: "login", name: account.name, remember });
      return { ok: true };
    },
    logout: () => dispatch({ type: "logout" }),
    addPost: (content, image) => dispatch({
      type: "add", id: Date.now(), content, image,
      time: new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })
    }),
    editPost: (id, content) => dispatch({ type: "edit", id, content }),
    toggleLike: id => dispatch({ type: "like", id, nid: uid() }),
    addComment: (id, text, replyToId) => dispatch({ type: "comment", id, text, replyToId, commentId: Date.now(), nid: uid() }),
    likeComment: (id, commentId) => dispatch({ type: "likeComment", id, commentId, nid: uid() }),
    editComment: (id, commentId, text) => dispatch({ type: "editComment", id, commentId, text }),
    toggleFollow: name => dispatch({ type: "follow", name, nid: uid() }),
    markRead: () => dispatch({ type: "markRead" }),
    toggleSave: id => dispatch({ type: "save", id }),
    setBio: bio => dispatch({ type: "bio", bio }),
    setAvatar: avatar => dispatch({ type: "avatar", avatar }),
    deleteComment: (id, commentId) => dispatch({ type: "deleteComment", id, commentId }),
    deletePost: id => {
      if (window.confirm("Xóa bài viết này?")) dispatch({ type: "delete", id });
    }
  }), []);

  return <AppContext.Provider value={{ ...state, ...actions }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
