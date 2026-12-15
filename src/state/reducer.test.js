import { test, expect } from "vitest";
import { reducer } from "./reducer";

const post = { id: 1, author: "An", time: "08:00", content: "xin chao", likedBy: [], comments: [] };
const base = { user: "Son", posts: [post] };

test("thich roi bo thich", () => {
  const liked = reducer(base, { type: "like", id: 1 });
  expect(liked.posts[0].likedBy).toEqual(["Son"]);
  const unliked = reducer(liked, { type: "like", id: 1 });
  expect(unliked.posts[0].likedBy).toEqual([]);
});

test("mot tai khoan khong the thich 2 lan cung luc", () => {
  const s = reducer(reducer(base, { type: "like", id: 1 }), { type: "like", id: 1 });
  expect(s.posts[0].likedBy.length).toBe(0);
});

test("dang bai moi len dau, tac gia la nguoi dang nhap", () => {
  const s = reducer(base, { type: "add", id: 2, time: "09:00", content: "bai moi" });
  expect(s.posts[0]).toMatchObject({ id: 2, author: "Son" });
  expect(s.posts.length).toBe(2);
});

test("binh luan duoc them vao bai", () => {
  const s = reducer(base, { type: "comment", id: 1, commentId: 9, text: "hay" });
  expect(s.posts[0].comments[0]).toEqual({ id: 9, author: "Son", text: "hay" });
});

test("chi xoa duoc bai cua chinh minh", () => {
  expect(reducer(base, { type: "delete", id: 1 }).posts.length).toBe(1);
  const mine = { user: "An", posts: [post] };
  expect(reducer(mine, { type: "delete", id: 1 }).posts.length).toBe(0);
});

test("chua dang nhap thi khong the thich/dang bai", () => {
  const anon = { user: null, posts: [post] };
  expect(reducer(anon, { type: "like", id: 1 })).toBe(anon);
  expect(reducer(anon, { type: "add", id: 3, time: "", content: "x" })).toBe(anon);
});

test("dang ky tao tai khoan va dang nhap luon", () => {
  const acc = { name: "Mai", key: "mai", salt: "00", hash: "ff" };
  const s = reducer({ user: null, posts: [], accounts: [] }, { type: "register", account: acc });
  expect(s.user).toBe("Mai");
  expect(s.accounts).toEqual([acc]);
});
