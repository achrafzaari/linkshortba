import { useEffect, useState } from 'react';
import { Link2, AlertCircle } from 'lucide-react';
import { getUrlBySlug, incrementClicks } from '../lib/urlService';

interface RedirectHandlerProps {
  slug: string;
  onNotFound: () => void;
}

export default function RedirectHandler({ slug, onNotFound }: RedirectHandlerProps) {
  const [error, setError] = useState(false);

  useEffect(() => {
    async function redirect() {
      try {
        const entry = await getUrlBySlug(slug);
        if (!entry) {
          setError(true);
          setTimeout(onNotFound, 3000);
          return;
        }
        await incrementClicks(entry.id);
        window.location.replace(entry.originalUrl);
      } catch {
        setError(true);
        setTimeout(onNotFound, 3000);
      }
    }
    redirect();
  }, [slug, onNotFound]);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-sm px-4">
          <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-7 h-7 text-red-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Link not found</h2>
          <p className="text-gray-500 text-sm">This short link doesn't exist or has been removed. Redirecting to home...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
          <Link2 className="w-7 h-7 text-teal-500 animate-pulse" />
        </div>
        <p className="text-gray-600 font-medium">Redirecting you...</p>
        <p className="text-gray-400 text-sm mt-1">Please wait a moment.</p>
      </div>
    </div>
  );
}
