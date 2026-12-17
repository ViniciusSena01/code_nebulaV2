import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { TechStack } from './sections/TechStack';
import { Projects } from './sections/Projects';
import { Trajectory } from './sections/Trajectory';
import { Contact } from './sections/Contact';

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0C0D0F]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <Hero />
          <About />
          <TechStack />
          <Projects />
          <Trajectory />
          <Contact />
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
