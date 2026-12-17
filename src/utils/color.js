export const hueOf = name => [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % 360;
export const coverOf = name => {
  const h = hueOf(name);
  return `linear-gradient(120deg, hsl(${h} 70% 55%), hsl(${(h + 70) % 360} 70% 50%))`;
};
