export const followingOf = (follows, name) => follows?.[name] ?? [];
export const followersOf = (follows, name) =>
  Object.entries(follows ?? {}).filter(([, list]) => list.includes(name)).map(([who]) => who);
