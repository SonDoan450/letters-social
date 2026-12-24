import { test, expect } from "vitest";
import { filterPosts } from "./feed";

const posts = [
  { id: 1, author: "Son", content: "bai cua toi #react" },
  { id: 2, author: "An", content: "bai cua An" },
  { id: 3, author: "Bo", content: "bai cua Bo #react" }
];
const base = { posts, user: "Son", following: ["An"], query: "" };
const ids = list => list.map(p => p.id);

test("tab Dang theo doi chi hien bai cua nguoi minh theo doi, khong co bai cua minh", () => {
  expect(ids(filterPosts({ ...base, tab: "following" }))).toEqual([2]);
});

test("chua theo doi ai thi tab Dang theo doi rong", () => {
  expect(filterPosts({ ...base, tab: "following", following: [] })).toEqual([]);
});

test("tab Bai cua toi va Tat ca", () => {
  expect(ids(filterPosts({ ...base, tab: "mine" }))).toEqual([1]);
  expect(ids(filterPosts({ ...base, tab: "all" }))).toEqual([1, 2, 3]);
});

test("tim kiem ket hop voi tab", () => {
  expect(ids(filterPosts({ ...base, tab: "all", query: "#REACT" }))).toEqual([1, 3]);
  expect(ids(filterPosts({ ...base, tab: "following", query: "#react" }))).toEqual([]);
});

test("tim kiem khong can go dau", () => {
  const p = [{ id: 1, author: "Đinh Sơn", content: "Chào mọi người" }];
  const args = { posts: p, tab: "all", user: "x", following: [] };
  expect(filterPosts({ ...args, query: "chao moi" }).length).toBe(1);
  expect(filterPosts({ ...args, query: "dinh son" }).length).toBe(1);
  expect(filterPosts({ ...args, query: "khong co" }).length).toBe(0);
});

test("loc theo chu de (bai cu khong co chu de tinh la Chia se)", () => {
  const p = [
    { id: 1, author: "A", content: "x", topic: "Học tập", likedBy: [] },
    { id: 2, author: "B", content: "y", topic: "Công nghệ", likedBy: [] },
    { id: 3, author: "C", content: "z", likedBy: [] }
  ];
  const args = { posts: p, tab: "all", user: "Son", following: [], query: "" };
  expect(ids(filterPosts({ ...args, topic: "Tất cả" }))).toEqual([1, 2, 3]);
  expect(ids(filterPosts({ ...args, topic: "Học tập" }))).toEqual([1]);
  expect(ids(filterPosts({ ...args, topic: "Chia sẻ" }))).toEqual([3]);
  expect(ids(filterPosts({ ...args, topic: "Không có" }))).toEqual([]);
});

test("chi hien bai da thich boi tai khoan hien tai, ket hop voi chu de", () => {
  const p = [
    { id: 1, author: "A", content: "x", topic: "Học tập", likedBy: ["Son"] },
    { id: 2, author: "B", content: "y", topic: "Công nghệ", likedBy: ["Son"] },
    { id: 3, author: "C", content: "z", topic: "Học tập", likedBy: ["Khac"] }
  ];
  const args = { posts: p, tab: "all", user: "Son", following: [], query: "" };
  expect(ids(filterPosts({ ...args, likedOnly: true }))).toEqual([1, 2]);
  expect(ids(filterPosts({ ...args, likedOnly: true, topic: "Học tập" }))).toEqual([1]);
});
