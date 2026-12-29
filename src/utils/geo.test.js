import { test, expect } from "vitest";
import { directionsLink, mapsLink, staticMapUrl } from "./geo";

const hcm = { lng: 106.7009, lat: 10.7769 };

test("anh ban do tinh: dung toa do [lng,lat], co ghim, ma hoa token", () => {
  const url = staticMapUrl(hcm, "pk.abc def");
  expect(url).toContain("https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/");
  expect(url).toContain("pin-l+e63946(106.7009,10.7769)");
  expect(url).toContain("/106.7009,10.7769,14/640x260@2x");
  expect(url).toContain("access_token=pk.abc%20def");
});

test("khong co token hoac toa do sai thi khong tao duong dan anh", () => {
  expect(staticMapUrl(hcm, "")).toBeNull();
  expect(staticMapUrl(hcm, undefined)).toBeNull();
  expect(staticMapUrl({ lng: 999, lat: 10 }, "pk.x")).toBeNull();
  expect(staticMapUrl({ lng: "a", lat: 10 }, "pk.x")).toBeNull();
  expect(staticMapUrl(null, "pk.x")).toBeNull();
});

test("lien ket Google Maps dung thu tu lat,lng", () => {
  expect(mapsLink(hcm)).toBe("https://www.google.com/maps?q=10.7769,106.7009");
  expect(directionsLink(hcm)).toBe("https://www.google.com/maps/dir/?api=1&destination=10.7769,106.7009");
});
