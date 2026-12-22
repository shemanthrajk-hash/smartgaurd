import { useEffect, useState } from 'react';
import { Moon, Snowflake, Sun } from 'lucide-react';
import { Link, NavLink } from 'react-router';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/demo', label: 'Live demo' },
  { to: '/compare', label: 'Compare' },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    document.documentElement.classList.toggle('dark', !dark);
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch { /* storage blocked */ }
    setDark(!dark);
  };
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/85 backdrop-blur-md shadow-[0_1px_0_hsl(var(--border))]' : 'bg-background'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5 min-h-[44px] rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-primary text-primary-foreground shadow-sm">
            <Snowflake size={18} strokeWidth={2.2} aria-hidden />
          </span>
          <span className="hidden sm:inline font-display font-semibold text-lg tracking-tight text-foreground">ColdChain Guard</span>
        </Link>
        <div className="flex items-center gap-1">
          <ul className="hidden md:flex items-center gap-1">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end className={({ isActive }) => `px-3 py-2 rounded-full text-sm font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button type="button" onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className="grid place-items-center w-11 h-11 rounded-full hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
            {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
          </button>
        </div>
      </nav>
      <ul className="md:hidden flex justify-around px-2 pb-2 bg-background/90">
        {LINKS.map((l) => (
          <li key={l.to}>
            <NavLink to={l.to} end className={({ isActive }) => `block px-2 py-1.5 rounded-full text-xs font-medium ${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground'}`}>{l.label}</NavLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
