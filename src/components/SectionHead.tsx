import Reveal from "./Reveal";
import { t, useLang, type L } from "../i18n";

interface SectionHeadProps {
  kicker: L;
  title: L;
  desc?: L;
}

export default function SectionHead({ kicker, title, desc }: SectionHeadProps) {
  const { lang } = useLang();
  return (
    <Reveal className="mb-12">
      <div className="mb-3.5 flex items-center gap-2.5 font-mono text-sm tracking-wide text-accent">
        <span className="h-px w-7 bg-accent" />
        {t(kicker, lang)}
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-[2.6rem]">
        {t(title, lang)}
      </h2>
      {desc && <p className="mt-3 max-w-xl text-dim">{t(desc, lang)}</p>}
    </Reveal>
  );
}
