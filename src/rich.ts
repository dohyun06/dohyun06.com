/** Inline marks in copy: **x** bold, {{x}} bold figure, [[x]] accent figure. */
export type Mark = "text" | "bold" | "num" | "fig";
export type Token = { mark: Mark; text: string };

const pattern = /\*\*(.+?)\*\*|\{\{(.+?)\}\}|\[\[(.+?)\]\]/g;

export function parse(s: string): Token[] {
  const out: Token[] = [];
  let last = 0;
  for (const m of s.matchAll(pattern)) {
    if (m.index > last) out.push({ mark: "text", text: s.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ mark: "bold", text: m[1] });
    else if (m[2] !== undefined) out.push({ mark: "num", text: m[2] });
    else out.push({ mark: "fig", text: m[3] });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ mark: "text", text: s.slice(last) });
  return out;
}

/** Copy without marks, for the CV. */
export function plain(s: string): string {
  return s.replace(pattern, (_, a, b, c) => a ?? b ?? c);
}

/** Every number in `s` scaled by `k` (0..1), keeping its decimal places; k = 1 returns `s` untouched. */
export function scaleNumbers(s: string, k: number): string {
  if (k >= 1) return s;
  return s.replace(/\d+(?:\.\d+)?/g, (m) => (parseFloat(m) * k).toFixed((m.split(".")[1] || "").length));
}
