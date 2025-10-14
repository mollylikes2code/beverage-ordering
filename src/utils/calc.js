export function groupBy(list, fn) {
  return list.reduce((acc, it) => {
    const key = fn(it);
    (acc[key] ||= []).push(it);
    return acc;
  }, {});
}
