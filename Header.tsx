import { Link2, BarChart2 } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'stats';
  onNavigate: (page: 'home' | 'stats') => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group"
        >
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center shadow-md shadow-teal-200">
            <Link2 className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-bold text-gray-900 text-lg tracking-tight">
            snip<span className="text-teal-500">.</span>ly
          </span>
        </button>

        <nav className="flex items-center gap-1">
          <button
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentPage === 'home'
                ? 'bg-teal-50 text-teal-700'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            Shorten
          </button>
          <button
            onClick={() => onNavigate('stats')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentPage === 'stats'
                ? 'bg-teal-50 text-teal-700'
                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            Stats
          </button>
        </nav>
      </div>
    </header>
  );
}
