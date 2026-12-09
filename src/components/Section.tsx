import type { ReactNode } from "react";
import { t, useLang, type L } from "../i18n";

/** A body row: the heading in the 160px label rail, content in the 680px column. */
export default function Section({ id, title, className, children }: { id: string; title: L; className?: string; children: ReactNode }) {
  const { lang } = useLang();
  return (
    <section id={id} className={className ? `row ${className}` : "row"}>
      <h2 className="rail-h">{t(title, lang)}</h2>
      <div className="col">{children}</div>
    </section>
  );
}
