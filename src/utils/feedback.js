// Lam sach: bo < >, gop khoang trang, cat dau cuoi.
export const cleanText = s => s.replace(/[<>]/g, "").replace(/\s+/g, " ").trim();

export function validateFeedback({ name, message }) {
  const errors = {};
  if (name.length < 2 || name.length > 30) errors.name = "Họ tên phải từ 2 đến 30 ký tự.";
  if (message.length < 10) errors.message = "Nội dung góp ý cần ít nhất 10 ký tự.";
  else if (message.length > 300) errors.message = "Nội dung góp ý tối đa 300 ký tự.";
  return errors;
}

export function saveFeedback(data) {
  try {
    const list = JSON.parse(localStorage.getItem("ls:feedback") ?? "[]");
    list.unshift({ ...data, time: Date.now() });
    localStorage.setItem("ls:feedback", JSON.stringify(list.slice(0, 50)));
  } catch { /* bo qua */ }
}
