export function normalizeResiValue(value: string): string {
  return value.replace(/\s+/g, '').toUpperCase();
}

export function cleanResiInput(input: string): string[] {
  return input
    .split(/\r?\n|[;,\t]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map(normalizeResiValue)
    .filter((item, index, list) => list.indexOf(item) === index);
}
