// "Ghi nho dang nhap": chi nho TEN tai khoan; mat khau khong bao gio duoc luu dang goc.
export const SESSION_KEY = "ls:session"; // sessionStorage: danh dau phien hien tai cua dang nhap KHONG ghi nho
export const LAST_KEY = "ls:lastName";   // localStorage: ten dang nhap gan nhat

export function rememberSession(remember, name) {
  try {
    if (remember) {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.setItem(LAST_KEY, name);
    } else {
      sessionStorage.setItem(SESSION_KEY, "1");
      localStorage.removeItem(LAST_KEY);
    }
  } catch { /* trinh duyet chan luu tru -> bo qua */ }
}

export function lastUsername() {
  try { return localStorage.getItem(LAST_KEY) ?? ""; } catch { return ""; }
}

export function sessionExpired(saved) {
  try { return saved.remember === false && !sessionStorage.getItem(SESSION_KEY); } catch { return false; }
}
