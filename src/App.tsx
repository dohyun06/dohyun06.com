import { LangProvider, t, useLang } from "./i18n";
import { ui } from "./data/content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function Footer() {
  const { lang } = useLang();
  return (
    <footer className="border-t border-line-soft py-8 text-center text-sm text-faint">
      <p className="font-mono">{t(ui.footer.text, lang)}</p>
    </footer>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
