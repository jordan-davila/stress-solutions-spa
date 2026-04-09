export function toArray<T>(value: T | T[] | null | undefined): NonNullable<T>[] {
  if (value === null || value === undefined) return []
  const arr = Array.isArray(value) ? value : [value]
  return arr.filter((v): v is NonNullable<T> => v !== null && v !== undefined)
}
