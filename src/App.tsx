import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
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

function Page({ children }: { children: React.ReactNode }) {
  useReveal();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);
  return <main className="pt-28 md:pt-16">{children}</main>;
}

export default function App() {
  const { pathname } = useLocation();
  return (
    <div className="min-h-dvh flex flex-col">
      <Nav />
      <div className="flex-1">
        <Routes key={pathname}>
          <Route path="/how-it-works" element={<Page><HowItWorks /><Journey /></Page>} />
          <Route path="/demo" element={<Page><Simulator /></Page>} />
          <Route path="/compare" element={<Page><Comparison /><Budget /></Page>} />
          <Route path="*" element={<Page><Hero /><Problem /></Page>} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
