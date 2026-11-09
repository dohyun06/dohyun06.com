import { LangProvider, t, useLang } from "./i18n";
import { ui } from "./data/content";
import Nav from "./components/Nav";
import RouteRail from "./components/RouteRail";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import StackMap from "./components/StackMap";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function Footer() {
  const { lang } = useLang();
  return (
    <footer className="mx-auto max-w-[1120px] border-t border-rule px-6 py-8 text-[0.86rem] text-mute">
      {t(ui.footer.text, lang)}
    </footer>
  );
}

export default function App() {
  return (
    <LangProvider>
      <RouteRail />
      <div className="lg:pl-[190px]">
        <Nav />
        <Hero />
        <main>
          <Projects />
          <About />
          <StackMap />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
