// Xac thuc phia trinh duyet: mat khau KHONG bao gio duoc luu dang goc, chi luu hash PBKDF2 + salt rieng.
const enc = new TextEncoder();
const ITERATIONS = 100_000;

const toHex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
const fromHex = hex => Uint8Array.from(hex.match(/../g), h => parseInt(h, 16));

export const nameKey = name => name.trim().toLowerCase();

export async function hashPassword(password, saltHex) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: fromHex(saltHex), iterations: ITERATIONS }, key, 256
  );
  return toHex(bits);
}

export function validateRegistration(name, password, confirm) {
  const clean = name.trim();
  if (clean.length < 3 || clean.length > 30) return "Tên hiển thị phải từ 3 đến 30 ký tự.";
  if (password.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự.";
  if (password !== confirm) return "Mật khẩu nhập lại không khớp.";
  return null;
}

export async function createAccount(name, password) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  return { name: name.trim(), key: nameKey(name), salt, hash: await hashPassword(password, salt) };
}

export async function checkPassword(account, password) {
  return (await hashPassword(password, account.salt)) === account.hash;
}
