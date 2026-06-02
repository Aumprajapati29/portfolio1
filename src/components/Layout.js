import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile, navItems } from '../data';
import Cursor from './Cursor';
import useReveal from '../useReveal';

const THEME_BY_PATH = {
  '/': 'theme-home',
  '/about': 'theme-about',
  '/work': 'theme-work',
  '/skills': 'theme-skills',
  '/resume': 'theme-about',
  '/contact': 'theme-contact',
};

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);
  return null;
}

export default function Layout() {
  const year = new Date().getFullYear();
  const { pathname } = useLocation();
  const theme = THEME_BY_PATH[pathname] || 'theme-home';
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Page-transition wipe — only on real navigations, never on first load.
  // (Comparing the previous path is robust against StrictMode double-effects.)
  const [wipeKey, setWipeKey] = useState(null);
  const prevPath = useRef(pathname);
  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setWipeKey(pathname);
    }
  }, [pathname]);

  // Dark, transparent nav only while sitting on the dark home hero.
  const onHero = pathname === '/' && !scrolled;
  useReveal(pathname);

  return (
    <div className={`page ${theme}`}>
      <Cursor />
      <ScrollToTop />
      {wipeKey && <div className="pagewipe" key={wipeKey} aria-hidden="true" />}

      <header className={`nav ${onHero ? 'nav--hero' : 'nav--solid'}`}>
        <div className="nav__inner">
          <Link className="nav__brand" to="/">
            {profile.name}
          </Link>
          <nav className="nav__links">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main key={pathname}>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer__bottom">
          <span>© {year} {profile.name}</span>
          <div className="footer__links">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
