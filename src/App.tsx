import { useReveal } from '@/hooks/useReveal';
import { Budget } from '@/sections/Budget';
import { Comparison } from '@/sections/Comparison';
import { Footer } from '@/sections/Footer';
import { Hero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { Journey } from '@/sections/Journey';
import { Nav } from '@/sections/Nav';
import { Problem } from '@/sections/Problem';
import { Simulator } from '@/sections/Simulator';

export default function App() {
  useReveal();
  return (
    <div className="min-h-dvh">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Simulator />
        <Comparison />
        <Journey />
        <Budget />
      </main>
      <Footer />
    </div>
  );
}
