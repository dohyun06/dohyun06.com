import { useEffect } from "react";
import { LangProvider, t, useLang } from "./i18n";
import { ui } from "./data/content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import { usePageMotion } from "./components/motion";

function Page() {
  const { lang } = useLang();
  useEffect(() => { document.title = t(ui.meta.title, lang); }, [lang]);
  usePageMotion();
  return (
    <>
      <Nav />
      <Hero />
      <main className="frame">
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="frame caption">
          <span>{t(ui.footer.text, lang)}</span>
          <a href="#top">{t(ui.footer.top, lang)}</a>
        </div>
      </footer>
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
