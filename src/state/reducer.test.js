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

const withAccounts = { user: "Son", accounts: [{ name: "An" }, { name: "Son" }], posts: [post], follows: {}, notifications: [] };

test("thich bai cua tai khoan khac thi gui thong bao (bo thich thi khong)", () => {
  const liked = reducer(withAccounts, { type: "like", id: 1, nid: 100 });
  expect(liked.notifications).toEqual([{ id: 100, to: "An", from: "Son", type: "like", postId: 1, read: false }]);
  const unliked = reducer(liked, { type: "like", id: 1, nid: 101 });
  expect(unliked.notifications.length).toBe(1);
});

test("khong tu thong bao cho chinh minh", () => {
  const own = { ...withAccounts, user: "An" };
  expect(reducer(own, { type: "like", id: 1, nid: 5 }).notifications).toEqual([]);
});

test("theo doi / huy theo doi va thong bao", () => {
  const on = reducer(withAccounts, { type: "follow", name: "An", nid: 7 });
  expect(on.follows.Son).toEqual(["An"]);
  expect(on.notifications[0]).toMatchObject({ to: "An", type: "follow" });
  expect(reducer(on, { type: "follow", name: "An", nid: 8 }).follows.Son).toEqual([]);
  expect(reducer(withAccounts, { type: "follow", name: "Son", nid: 9 })).toBe(withAccounts);
});

test("chi tac gia moi sua duoc bai", () => {
  expect(reducer(withAccounts, { type: "edit", id: 1, content: "moi" }).posts[0].content).toBe("xin chao");
  const mine = reducer({ ...withAccounts, user: "An" }, { type: "edit", id: 1, content: " moi " });
  expect(mine.posts[0]).toMatchObject({ content: "moi", edited: true });
});

test("danh dau da doc chi ap dung cho thong bao cua minh", () => {
  const s = { ...withAccounts, notifications: [{ id: 1, to: "Son", read: false }, { id: 2, to: "An", read: false }] };
  const r = reducer(s, { type: "markRead" });
  expect(r.notifications.map(n => n.read)).toEqual([true, false]);
});

test("luu / bo luu bai viet", () => {
  const a = reducer(withAccounts, { type: "save", id: 1 });
  expect(a.saved.Son).toEqual([1]);
  expect(reducer(a, { type: "save", id: 1 }).saved.Son).toEqual([]);
  expect(reducer({ ...withAccounts, user: null }, { type: "save", id: 1 }).saved).toBeUndefined();
});

test("gioi thieu ca nhan duoc cat toi da 160 ky tu", () => {
  const s = reducer(withAccounts, { type: "bio", bio: "  " + "a".repeat(200) + "  " });
  expect(s.profiles.Son.bio.length).toBe(160);
});

test("xoa binh luan: nguoi viet hoac chu bai", () => {
  const p = { ...post, comments: [{ id: 1, author: "Son", text: "a" }, { id: 2, author: "Bo", text: "b" }] };
  const s = { ...withAccounts, posts: [p] };
  expect(reducer(s, { type: "deleteComment", id: 1, commentId: 1 }).posts[0].comments.map(c => c.id)).toEqual([2]);
  expect(reducer(s, { type: "deleteComment", id: 1, commentId: 2 }).posts[0].comments.map(c => c.id)).toEqual([1, 2]);
  const owner = reducer({ ...s, user: "An" }, { type: "deleteComment", id: 1, commentId: 2 });
  expect(owner.posts[0].comments.map(c => c.id)).toEqual([1]);
});

test("doi va xoa anh dai dien", () => {
  const img = "data:image/jpeg;base64,AAAA";
  const a = reducer(withAccounts, { type: "avatar", avatar: img });
  expect(a.profiles.Son.avatar).toBe(img);
  expect(reducer(a, { type: "avatar", avatar: null }).profiles.Son.avatar).toBeUndefined();
  expect(reducer(a, { type: "avatar", avatar: "http://x/y.png" })).toBe(a); // khong chap nhan nguon la
  expect(reducer({ ...withAccounts, user: null }, { type: "avatar", avatar: img })).toEqual({ ...withAccounts, user: null });
});

// ---- Tuong tac binh luan ----
const cPost = { id: 1, author: "Bo", time: "", content: "x", likedBy: [], comments: [{ id: 10, author: "An", text: "goc" }] };
const cState = { user: "Son", accounts: [{ name: "An" }, { name: "Son" }, { name: "Bo" }], posts: [cPost], notifications: [] };

test("tra loi binh luan: gan vao binh luan goc va thong bao dung nguoi", () => {
  const s = reducer(cState, { type: "comment", id: 1, text: "tl", replyToId: 10, commentId: 11, nid: 1000 });
  expect(s.posts[0].comments[1]).toEqual({ id: 11, author: "Son", text: "tl", parentId: 10, replyTo: "An" });
  expect(s.notifications.map(n => [n.to, n.type])).toEqual([["Bo", "comment"], ["An", "reply"]]);
  expect(new Set(s.notifications.map(n => n.id)).size).toBe(2);
  // tra loi mot tra loi -> van gan vao binh luan goc
  const s2 = reducer({ ...s, user: "An" }, { type: "comment", id: 1, text: "lai", replyToId: 11, commentId: 12, nid: 2000 });
  expect(s2.posts[0].comments[2]).toMatchObject({ parentId: 10, replyTo: "Son" });
});

test("thich binh luan: bat/tat va thong bao cho tac gia binh luan", () => {
  const on = reducer(cState, { type: "likeComment", id: 1, commentId: 10, nid: 5 });
  expect(on.posts[0].comments[0].likedBy).toEqual(["Son"]);
  expect(on.notifications[0]).toMatchObject({ to: "An", type: "commentLike" });
  const off = reducer(on, { type: "likeComment", id: 1, commentId: 10, nid: 6 });
  expect(off.posts[0].comments[0].likedBy).toEqual([]);
  expect(off.notifications.length).toBe(1);
});

test("chi tac gia moi sua duoc binh luan", () => {
  expect(reducer(cState, { type: "editComment", id: 1, commentId: 10, text: "moi" }).posts[0].comments[0].text).toBe("goc");
  const own = reducer({ ...cState, user: "An" }, { type: "editComment", id: 1, commentId: 10, text: " moi " });
  expect(own.posts[0].comments[0]).toMatchObject({ text: "moi", edited: true });
});

test("xoa binh luan goc thi xoa luon cac tra loi", () => {
  const withReply = reducer(cState, { type: "comment", id: 1, text: "tl", replyToId: 10, commentId: 11, nid: 1 });
  const gone = reducer({ ...withReply, user: "An" }, { type: "deleteComment", id: 1, commentId: 10 });
  expect(gone.posts[0].comments).toEqual([]);
  const onlyReply = reducer(withReply, { type: "deleteComment", id: 1, commentId: 11 });
  expect(onlyReply.posts[0].comments.map(c => c.id)).toEqual([10]);
});

test("co ghi nho dang nhap mac dinh, tat duoc khi dang nhap/dang ky", () => {
  const base = { user: null, posts: [], accounts: [] };
  expect(reducer(base, { type: "login", name: "An" }).remember).toBe(true);
  expect(reducer(base, { type: "login", name: "An", remember: false }).remember).toBe(false);
  const acc = { name: "Mai", key: "mai", salt: "00", hash: "ff" };
  expect(reducer(base, { type: "register", account: acc, remember: false }).remember).toBe(false);
});

test("bai moi luu chu de (mac dinh Chia se)", () => {
  const a = reducer(base, { type: "add", id: 5, time: "", content: "x", topic: "Học tập" });
  expect(a.posts[0].topic).toBe("Học tập");
  expect(reducer(base, { type: "add", id: 6, time: "", content: "y" }).posts[0].topic).toBe("Chia sẻ");
});

test("gop bai API: them vao cuoi, khong tai lai trung id", () => {
  const api = [{ id: "api-1", author: "T1", content: "a", likedBy: [], comments: [] }, { id: "api-2", author: "T2", content: "b", likedBy: [], comments: [] }];
  const once = reducer(base, { type: "mergeApi", posts: api });
  expect(once.posts.map(p => p.id)).toEqual([1, "api-1", "api-2"]);
  expect(reducer(once, { type: "mergeApi", posts: api })).toBe(once);
  const more = reducer(once, { type: "mergeApi", posts: [...api, { id: "api-3", author: "T3", content: "c", likedBy: [], comments: [] }] });
  expect(more.posts.map(p => p.id)).toEqual([1, "api-1", "api-2", "api-3"]);
});

// ---- Khao sat + ghim bai ----
test("dang bai co khao sat: 2-4 lua chon hop le", () => {
  const a = reducer(base, { type: "add", id: 7, time: "", content: "Hỏi", poll: [" React ", "", "Vue", "Svelte", "Angular", "Solid"] });
  expect(a.posts[0].poll.options.map(o => o.text)).toEqual(["React", "Vue", "Svelte", "Angular"]);
  expect(reducer(base, { type: "add", id: 8, time: "", content: "Hỏi", poll: ["Chỉ một"] }).posts[0].poll).toBeUndefined();
});

test("binh chon: moi tai khoan 1 lua chon, doi lua chon, bam lai de bo chon", () => {
  const s0 = reducer(base, { type: "add", id: 7, time: "", content: "Hỏi", poll: ["A", "B"] });
  const v = (s, index) => reducer(s, { type: "vote", id: 7, index });
  const votes = s => s.posts[0].poll.options.map(o => o.votes);
  const s1 = v(s0, 0);
  expect(votes(s1)).toEqual([["Son"], []]);
  const s2 = v(s1, 1);
  expect(votes(s2)).toEqual([[], ["Son"]]);
  expect(votes(v(s2, 1))).toEqual([[], []]);
  expect(v(s0, 5)).toEqual(s0); // lua chon khong ton tai: noi dung khong doi
  const anon = { ...s0, user: null };
  expect(reducer(anon, { type: "vote", id: 7, index: 0 })).toBe(anon); // chua dang nhap thi khong binh chon duoc
});

test("ghim bai: chi bai cua minh, bam lai de bo ghim, ghim bai khac thi thay the", () => {
  const own = { user: "An", posts: [post, { ...post, id: 2 }], profiles: {} };
  const a = reducer(own, { type: "pin", id: 1 });
  expect(a.profiles.An.pinned).toBe(1);
  expect(reducer(a, { type: "pin", id: 2 }).profiles.An.pinned).toBe(2);
  expect(reducer(a, { type: "pin", id: 1 }).profiles.An.pinned).toBeUndefined();
  expect(reducer({ ...own, user: "Son" }, { type: "pin", id: 1 })).toEqual({ ...own, user: "Son" });
});

test("bai dang co the dinh kem vi tri {lng, lat} hop le", () => {
  const a = reducer(base, { type: "add", id: 9, time: "", content: "x", location: { lng: 106.7009, lat: 10.7769 } });
  expect(a.posts[0].location).toEqual({ lng: 106.7009, lat: 10.7769 });
  expect(reducer(base, { type: "add", id: 9, time: "", content: "x" }).posts[0].location).toBeUndefined();
  for (const bad of [{ lng: "a", lat: 1 }, { lng: 200, lat: 10 }, { lng: 10, lat: 95 }, { lng: NaN, lat: 1 }, null]) {
    expect(reducer(base, { type: "add", id: 9, time: "", content: "x", location: bad }).posts[0].location).toBeUndefined();
  }
});
