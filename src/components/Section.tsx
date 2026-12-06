import type { ReactNode } from "react";
import { t, useLang, type L } from "../i18n";

/** `wide` puts the heading above the content so the content can use the full width. */
export default function Section({ id, title, desc, wide, children }: { id: string; title: L; desc?: L; wide?: boolean; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section id={id} className={`mx-auto grid max-w-[1120px] gap-x-12 gap-y-6 border-t border-rule px-6 py-14 md:py-24 ${wide ? "" : "md:grid-cols-[4fr_8fr]"}`}>
      <div className={wide ? "max-w-[60ch]" : "self-start md:sticky md:top-20 lg:top-8"}>
        <h2 className="text-balance text-[1.6rem] font-bold leading-tight tracking-tight">{t(title, lang)}</h2>
        {desc && <p className="mt-2.5 text-[0.95rem] text-mute">{t(desc, lang)}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
