import { test, expect, vi, afterEach } from "vitest";
import { getPosts, isApiPost, sendPost } from "./postService";

afterEach(() => vi.unstubAllGlobals());

test("getPosts: goi _limit=5 va anh xa du lieu ve cau truc PostCard", async () => {
  const f = vi.fn().mockResolvedValue({ ok: true, json: async () => [{ id: 1, userId: 3, title: "t", body: "noi dung" }] });
  vi.stubGlobal("fetch", f);
  const posts = await getPosts();
  expect(f.mock.calls[0][0]).toContain("_limit=5");
  expect(posts[0]).toMatchObject({ id: "api-1", author: "Thành viên 3", topic: "Công nghệ", content: "noi dung", likedBy: [], comments: [] });
  expect(isApiPost(posts[0])).toBe(true);
  expect(isApiPost({ id: 123 })).toBe(false);
});

test("getPosts: response.ok = false thi bao loi", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  await expect(getPosts()).rejects.toThrow("Không tải được bài viết");
});

test("getPosts: mat mang thi bao loi than thien, huy yeu cau (AbortError) thi giu nguyen", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
  await expect(getPosts()).rejects.toThrow("Không tải được bài viết");
  const abort = Object.assign(new Error("aborted"), { name: "AbortError" });
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(abort));
  await expect(getPosts()).rejects.toMatchObject({ name: "AbortError" });
});

test("sendPost: POST JSON chi gom title/body/userId", async () => {
  const f = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ id: 101 }) });
  vi.stubGlobal("fetch", f);
  expect(await sendPost({ topic: "Học tập", content: "xin chao", image: "bo-qua" })).toEqual({ id: 101 });
  const [, opts] = f.mock.calls[0];
  expect(opts.method).toBe("POST");
  expect(opts.headers["Content-Type"]).toBe("application/json");
  expect(JSON.parse(opts.body)).toEqual({ title: "Học tập", body: "xin chao", userId: 1 });
});

test("sendPost: loi mang hoac !ok deu bao 'Gui bai viet that bai'", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
  await expect(sendPost({ topic: "x", content: "y" })).rejects.toThrow("Gửi bài viết thất bại");
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
  await expect(sendPost({ topic: "x", content: "y" })).rejects.toThrow("Gửi bài viết thất bại");
});
