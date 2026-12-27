import Navigation from './components/Navigation/Navigation';
import Hero from './sections/Hero/Hero';
import Projects from './sections/Projects/Projects';

function App() {
  return (
    <div id="top">
      <Navigation />

      <main>
        <Hero />
        <Projects />
      </main>
    </div>
  );
}

export default App;
