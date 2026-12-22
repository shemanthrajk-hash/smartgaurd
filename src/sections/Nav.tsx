import { useEffect, useState } from 'react';
import { Snowflake } from 'lucide-react';

const LINKS = [
  { href: '#problem', label: 'Problem' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#simulator', label: 'Live demo' },
  { href: '#compare', label: 'Compare' },
  { href: '#journey', label: 'Journey' },
  { href: '#budget', label: 'Budget' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/85 backdrop-blur-md shadow-[0_1px_0_hsl(var(--border))]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2.5 min-h-[44px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Snowflake size={18} strokeWidth={2.2} aria-hidden />
          </span>
          <span className="font-display font-semibold text-lg tracking-tight text-foreground">ColdChain Guard</span>
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#simulator"
          className="hidden md:inline-flex items-center justify-center h-10 px-5 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-sm hover:bg-[hsl(204,80%,14%)] active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Try the simulator
        </a>
        <a
          href="#simulator"
          className="md:hidden inline-flex items-center justify-center h-11 px-4 rounded-full bg-primary text-primary-foreground text-sm font-semibold active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Live demo
        </a>
      </nav>
    </header>
  );
}
