import Hero from "./components/Hero";
import Logo from "./components/Logo";

function App() {
  return (
    <div className="min-h-screen bg-canvas p-4 text-ink">
      <main>
        <Hero />
      </main>
      <footer className="px-6 py-10">
        <Logo background="light" />
      </footer>
    </div>
  );
}

export default App;
