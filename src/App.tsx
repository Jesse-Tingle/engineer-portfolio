import Navigation from './components/Navigation/Navigation';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';
import Skills from './sections/Skills/Skills';
import About from './sections/About/About';

function App() {
  return (
    <div id="top">
      <Navigation />

      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
      </main>
    </div>
  );
}

export default App;
