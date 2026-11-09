import type { ReactNode } from "react";
import { t, useLang, type L } from "../i18n";

export default function Section({ id, title, desc, children }: { id: string; title: L; desc?: L; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section id={id} className="mx-auto grid max-w-[1120px] gap-x-12 gap-y-6 border-t border-rule px-6 py-14 md:grid-cols-[4fr_8fr] md:py-24">
      <div className="self-start md:sticky md:top-20 lg:top-8">
        <h2 className="text-balance text-[1.6rem] font-bold leading-tight tracking-tight">{t(title, lang)}</h2>
        {desc && <p className="mt-2.5 text-[0.95rem] text-mute">{t(desc, lang)}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
