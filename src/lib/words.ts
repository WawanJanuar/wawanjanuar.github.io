// Splits each part's text into individual words for the `.sr > .sw` scroll-scrubbed
// reveal (see src/scripts/scrollFx.ts). Ported 1:1 from design-handoff/design/Main.dc.html's
// `words()` helper — `br` only applies to a part's last word, so a <br> can be inserted
// after it without breaking mid-part.

export interface WordPart {
  t: string;
  c?: string;
  s?: string;
  br?: boolean;
}

export interface Word {
  t: string;
  c: string;
  s: string;
  br: boolean;
}

export function words(parts: WordPart[]): Word[] {
  const out: Word[] = [];
  parts.forEach((pt) => {
    const arr = pt.t.split(" ");
    arr.forEach((t, i) => {
      out.push({
        t,
        c: pt.c || "#EDEDED",
        s: pt.s || "none",
        br: !!pt.br && i === arr.length - 1,
      });
    });
  });
  return out;
}
