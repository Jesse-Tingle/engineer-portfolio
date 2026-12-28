import Navigation from './components/Navigation/Navigation';
import Footer from './components/Footer/Footer';

import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import About from './sections/About/About';
import Contact from './sections/Contact/Contact';

function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navigation />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
