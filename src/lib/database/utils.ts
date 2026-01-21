export function parseIncludeParam(param: string | null | undefined): Set<string> {
  if (!param) {
    return new Set();
  }
  return new Set(
    param
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function parseOptionalDate(value: string | null | undefined): Date | undefined {
  if (!value) {
    return undefined;
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
