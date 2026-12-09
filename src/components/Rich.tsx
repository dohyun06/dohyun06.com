import { parse, scaleNumbers } from "../rich";

/** Copy with inline marks; figures are scaled by `k` while they count up. */
export default function Rich({ text, k = 1 }: { text: string; k?: number }) {
  return parse(text).map((tok, i) => {
    if (tok.mark === "bold") return <b key={i}>{tok.text}</b>;
    if (tok.mark === "num") return <b key={i} className="num">{scaleNumbers(tok.text, k)}</b>;
    if (tok.mark === "fig") return <span key={i} className="fig num">{scaleNumbers(tok.text, k)}</span>;
    return tok.text;
  });
}
