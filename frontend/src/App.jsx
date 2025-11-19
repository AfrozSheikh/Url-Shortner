import { Route, Routes, Link, NavLink } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Stats from './pages/Stats.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">

      {/* NAVBAR */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-lg">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link 
            to="/" 
            className="text-lg font-bold tracking-tight text-sky-400 hover:text-sky-300 transition"
          >
            URL Shortener
          </Link>

          <nav className="flex gap-6 text-sm">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition ${
                  isActive ? "text-sky-400 font-medium" : "text-slate-300 hover:text-sky-400"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/stats"
              className={({ isActive }) =>
                `transition ${
                  isActive ? "text-sky-400 font-medium" : "text-slate-300 hover:text-sky-400"
                }`
              }
            >
              Stats
            </NavLink>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 w-full flex justify-center">
        <div className="max-w-2xl w-full px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 text-xs text-slate-500 py-4 text-center">
       Made with 😍 by Afroz
      </footer>

    </div>
  );
}
