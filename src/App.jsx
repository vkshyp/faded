import Hero from "./components/Hero";

function App() {
  return (
    <div>
      <Hero />

      {/*  Required for scroll animation */}
      <div className="h-[200vh] bg-white"></div>
    </div>
  );
}

export default App;