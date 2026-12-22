import Hero from "../components/home/Hero";
import About from "../components/home/About";
import EventsExperiences from "../components/home/EventsExperiences";
import Team from "../components/home/Team";
import Footer from "../components/layout/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <main>
        <Hero />
        <About />
        <EventsExperiences />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
