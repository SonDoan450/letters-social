import { test, expect } from "vitest";
import { extractTags, topTags } from "./text";
import { followersOf, followingOf } from "../state/selectors";

test("tach hashtag (ho tro tieng Viet)", () => {
  expect(extractTags("Học #React và #Ứng_dụng_web nhé #React")).toEqual(["#react", "#ứng_dụng_web", "#react"]);
  expect(extractTags("khong co tag")).toEqual([]);
});

test("hashtag thinh hanh", () => {
  const posts = [{ content: "#a #b" }, { content: "#a" }, { content: "#a #a" }];
  expect(topTags(posts, 2)).toEqual([["#a", 3], ["#b", 1]]);
});

test("nguoi theo doi / dang theo doi", () => {
  const f = { An: ["Bo", "Cu"], Bo: ["Cu"] };
  expect(followingOf(f, "An")).toEqual(["Bo", "Cu"]);
  expect(followersOf(f, "Cu")).toEqual(["An", "Bo"]);
  expect(followersOf(f, "An")).toEqual([]);
});

import { normalizeText, searchPeople } from "./text";
test("tim kiem khong phan biet dau va hoa thuong", () => {
  expect(normalizeText("Đinh Sơn")).toBe("dinh son");
  expect(searchPeople(["Sơn Đoàn", "Mai", "Nam"], "son")).toEqual(["Sơn Đoàn"]);
  expect(searchPeople(["Sơn Đoàn", "Mai"], "DOAN")).toEqual(["Sơn Đoàn"]);
  expect(searchPeople(["Mai"], "   ")).toEqual([]);
});

import { tokenize } from "./text";
test("tach hashtag va duong dan, bo dau cau cuoi link", () => {
  expect(tokenize("Xem https://a.com/x. Hay #React!")).toEqual([
    { type: "text", value: "Xem " },
    { type: "url", value: "https://a.com/x" },
    { type: "text", value: "." },
    { type: "text", value: " Hay " },
    { type: "tag", value: "#React" },
    { type: "text", value: "!" }
  ]);
  expect(tokenize("chi chu thuong")).toEqual([{ type: "text", value: "chi chu thuong" }]);
});

test("urls=false: link khong tro thanh lien ket", () => {
  expect(tokenize("a https://b.com", { urls: false }).map(t => t.type)).toEqual(["text", "text"]);
});

test("khong bien javascript: thanh lien ket", () => {
  expect(tokenize("javascript:alert(1)").every(t => t.type === "text")).toBe(true);
});
