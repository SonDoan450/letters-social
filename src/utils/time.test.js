import { test, expect } from "vitest";
import { timeLabel } from "./time";

const now = 1_800_000_000_000;
test("thoi gian tuong doi", () => {
  expect(timeLabel({ id: now - 5_000, time: "x" }, now)).toBe("Vừa xong");
  expect(timeLabel({ id: now - 5 * 60_000, time: "x" }, now)).toBe("5 phút trước");
  expect(timeLabel({ id: now - 3 * 3_600_000, time: "x" }, now)).toBe("3 giờ trước");
  expect(timeLabel({ id: now - 2 * 86_400_000, time: "x" }, now)).toBe("2 ngày trước");
});
test("bai mau giu gio co dinh", () => {
  expect(timeLabel({ id: 1, time: "08:30" }, now)).toBe("08:30");
});

import { formatFull } from "./time";
test("thoi gian cu the cua binh luan", () => {
  expect(formatFull(new Date(2026, 11, 15, 14, 5).getTime())).toBe("14:05 15/12/2026");
  expect(formatFull(new Date(2027, 0, 3, 9, 7).getTime())).toBe("09:07 03/01/2027");
});

test("bai tu API (id dang chuoi) giu nhan co dinh", () => {
  expect(timeLabel({ id: "api-1", time: "Từ API" }, now)).toBe("Từ API");
});
