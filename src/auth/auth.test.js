import { test, expect } from "vitest";
import { checkPassword, createAccount, nameKey, validateRegistration } from "./auth";

test("kiem tra du lieu dang ky", () => {
  expect(validateRegistration("ab", "123456", "123456")).toMatch(/3 đến 30/);
  expect(validateRegistration("Sơn", "123", "123")).toMatch(/6 ký tự/);
  expect(validateRegistration("Sơn", "123456", "654321")).toMatch(/không khớp/);
  expect(validateRegistration("  Sơn  ", "123456", "123456")).toBeNull();
});

test("mat khau duoc bam, khong luu dang goc", async () => {
  const acc = await createAccount("  Sơn ", "matkhau123");
  expect(acc.name).toBe("Sơn");
  expect(acc.key).toBe("sơn");
  expect(JSON.stringify(acc)).not.toContain("matkhau123");
  expect(await checkPassword(acc, "matkhau123")).toBe(true);
  expect(await checkPassword(acc, "sai-roi")).toBe(false);
});

test("cung mat khau nhung salt khac thi hash khac", async () => {
  const a = await createAccount("An", "giongnhau");
  const b = await createAccount("Bo", "giongnhau");
  expect(a.hash).not.toBe(b.hash);
});

test("nameKey khong phan biet hoa thuong", () => {
  expect(nameKey(" SƠN ")).toBe(nameKey("sơn"));
});
