import Navbar from "./components/nav/navbar";
import Hero from "./components/hero-daylight/hero";
import ThemeToggle from "./components/day-night-toggle/day-night";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <ThemeToggle />
      <Hero />
    </main>
  );
}