function dedent(str: string): string {
  const lines = str.split("\n");
  while (lines.length && lines[0].trim() === "") lines.shift();
  while (lines.length && lines.at(-1)!.trim() === "") lines.pop();
  const indent = Math.min(
    ...lines
      .filter((l) => l.trim() !== "")
      .map((l) => l.match(/^[ \t]*/)![0].length),
  );
  return lines.map((l) => l.slice(indent)).join("\n");
}

export function html(
  strings: TemplateStringsArray,
  ...values: unknown[]
): string {
  return dedent(String.raw({ raw: strings.raw }, ...values));
}
