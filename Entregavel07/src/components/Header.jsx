import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

export function Header() {
  const { theme, toggleTheme } = useTheme();

  const navClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="font-extrabold text-lg text-slate-900 dark:text-white">
          DevHub<span className="text-blue-600 dark:text-blue-400">Explorer</span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navClass}>
            Início
          </NavLink>
          <NavLink to="/explorar" className={navClass}>
            Explorar API
          </NavLink>
          <NavLink to="/sobre" className={navClass}>
            Arquitetura
          </NavLink>
        </nav>

        <button
          onClick={toggleTheme}
          aria-label="Alternar tema"
          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          {theme === 'light' ? '🌙 Escuro' : '☀️ Claro'}
        </button>
      </div>
    </header>
  );
}