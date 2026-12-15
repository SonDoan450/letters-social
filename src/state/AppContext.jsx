import { createContext, useContext, useEffect, useMemo, useReducer, useRef } from "react";
import { initialPosts } from "../data/posts";
import { reducer } from "./reducer";
import { checkPassword, createAccount, nameKey, validateRegistration } from "../auth/auth";

const KEY = "ls:state";
const AppContext = createContext(null);
// Ten cua cac tac gia bai mau: khong cho dang ky de tranh gia mao.
const SEED_AUTHORS = new Set(initialPosts.map(p => nameKey(p.author)));

function load() {
  const fresh = { user: null, posts: initialPosts, accounts: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...fresh, ...JSON.parse(raw) };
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
    async register(name, password, confirm) {
      const error = validateRegistration(name, password, confirm);
      if (error) return { ok: false, error };
      const key = nameKey(name);
      if (SEED_AUTHORS.has(key) || stateRef.current.accounts.some(a => a.key === key)) {
        return { ok: false, error: "Tên này đã có người sử dụng." };
      }
      dispatch({ type: "register", account: await createAccount(name, password) });
      return { ok: true };
    },
    async login(name, password) {
      const account = stateRef.current.accounts.find(a => a.key === nameKey(name));
      if (!account || !(await checkPassword(account, password))) {
        return { ok: false, error: "Tên hoặc mật khẩu không đúng." };
      }
      dispatch({ type: "login", name: account.name });
      return { ok: true };
    },
    logout: () => dispatch({ type: "logout" }),
    addPost: content => dispatch({
      type: "add", id: Date.now(), content,
      time: new Date().toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" })
    }),
    toggleLike: id => dispatch({ type: "like", id }),
    addComment: (id, text) => dispatch({ type: "comment", id, text, commentId: Date.now() }),
    deletePost: id => {
      if (window.confirm("Xóa bài viết này?")) dispatch({ type: "delete", id });
    }
  }), []);

  return <AppContext.Provider value={{ ...state, ...actions }}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
