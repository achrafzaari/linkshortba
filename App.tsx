import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import StatsPage from './components/StatsPage';
import RedirectHandler from './components/RedirectHandler';

type Page = 'home' | 'stats';

function getRedirectSlug(): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get('r');
}

function getPageFromUrl(): Page {
  const params = new URLSearchParams(window.location.search);
  return params.get('page') === 'stats' ? 'stats' : 'home';
}

export default function App() {
  const redirectSlug = getRedirectSlug();
  const [page, setPage] = useState<Page>(getPageFromUrl);

  useEffect(() => {
    const handlePop = () => setPage(getPageFromUrl());
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  const navigateTo = useCallback((target: Page) => {
    const params = new URLSearchParams();
    if (target === 'stats') params.set('page', 'stats');
    const newUrl = params.toString() ? `?${params.toString()}` : '/';
    window.history.pushState({}, '', newUrl);
    setPage(target);
  }, []);

  if (redirectSlug) {
    return (
      <RedirectHandler
        slug={redirectSlug}
        onNotFound={() => {
          window.history.replaceState({}, '', '/');
          window.location.reload();
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={page} onNavigate={navigateTo} />

      {page === 'home' && <HomePage />}
      {page === 'stats' && <StatsPage />}

      <footer className="border-t border-gray-100 bg-white mt-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} snip.ly &mdash; Free URL Shortener
          </p>
          <p className="text-xs text-gray-300">Built with React &amp; Firebase</p>
        </div>
      </footer>
    </div>
  );
}
