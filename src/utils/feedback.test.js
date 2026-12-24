import { test, expect } from "vitest";
import { cleanText, validateFeedback } from "./feedback";

test("lam sach noi dung gop y", () => {
  expect(cleanText("  <b>Xin   chào</b>  \n bạn ")).toBe("bXin chào/b bạn");
});

test("kiem tra hop le gop y", () => {
  expect(validateFeedback({ name: "A", message: "ngan" })).toEqual({
    name: "Họ tên phải từ 2 đến 30 ký tự.", message: "Nội dung góp ý cần ít nhất 10 ký tự."
  });
  expect(validateFeedback({ name: "Sơn", message: "Giao diện rất đẹp và dễ dùng!" })).toEqual({});
  expect(validateFeedback({ name: "Sơn", message: "x".repeat(301) }).message).toMatch(/tối đa 300/);
});
