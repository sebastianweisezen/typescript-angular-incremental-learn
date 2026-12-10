export function isEven(value: number): boolean {
  return value % 2 === 0;
}

export function parseId(text: string | undefined): number | undefined {
  if (text === undefined || !/^\d+$/.test(text)) {
    return undefined;
  }
  return Number(text);
}
