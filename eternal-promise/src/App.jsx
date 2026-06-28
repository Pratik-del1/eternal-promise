import { useEffect, useState } from "react";

import AnimatedBackground from "./components/AnimatedBackground";
import FloatingHearts from "./components/FloatingHearts";
import MouseGlow from "./components/MouseGlow";

import LoadingScreen from "./components/LoadingScreen";

import Hero from "./components/Hero";
import Story from "./components/Story";
import Letter from "./components/Letter/Letter";
import Gallery from "./components/Gallery";
import Reasons from "./components/Reasons";
import ForgiveMe from "./components/ForgiveMe";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070812] text-white">
      <AnimatedBackground />
      <MouseGlow />
      <FloatingHearts />

      <main className="relative z-20">
        <Hero />
        <Story />
        <Letter />
        <Gallery />
        <Reasons />
        <ForgiveMe />
        <Footer />
      </main>
    </div>
  );
}

export default App;