import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // mapbox-gl/esm dung Web Worker tach nhieu phan: dinh dang mac dinh "iife" cua Vite khong ho tro,
  // neu thieu dong nay `npm run dev` van chay nhung `npm run build` (va Vercel) se bao loi.
  worker: { format: "es" },
});
