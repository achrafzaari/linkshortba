import { useEffect, useState } from 'react';
import { BarChart2, TrendingUp, Link2, MousePointerClick, RefreshCw, ExternalLink } from 'lucide-react';
import { getAllUrls } from '../lib/urlService';
import type { UrlEntry } from '../lib/urlService';

export default function StatsPage() {
  const [urls, setUrls] = useState<UrlEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function fetchUrls() {
    try {
      const data = await getAllUrls();
      setUrls(data);
    } catch {
      /* silent */
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => { fetchUrls(); }, []);

  async function handleRefresh() {
    setRefreshing(true);
    await fetchUrls();
  }

  const totalClicks = urls.reduce((sum, u) => sum + u.clicks, 0);
  const topLink = urls.reduce<UrlEntry | null>((top, u) => (!top || u.clicks > top.clicks ? u : top), null);
  const avgClicks = urls.length ? Math.round(totalClicks / urls.length) : 0;

  function formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(date);
  }

  function truncate(str: string, max: number): string {
    return str.length > max ? str.slice(0, max) + '...' : str;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-400 text-sm">Loading stats...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Overview</h2>
          <p className="text-gray-500 text-sm mt-1">{urls.length} links tracked</p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-all text-sm font-medium disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center">
              <Link2 className="w-4.5 h-4.5 text-teal-500" />
            </div>
            <span className="text-sm font-medium text-gray-500">Total Links</span>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{urls.length}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <MousePointerClick className="w-4.5 h-4.5 text-blue-500" />
            </div>
            <span className="text-sm font-medium text-gray-500">Total Clicks</span>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{totalClicks.toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
              <TrendingUp className="w-4.5 h-4.5 text-amber-500" />
            </div>
            <span className="text-sm font-medium text-gray-500">Avg. Clicks / Link</span>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{avgClicks}</p>
        </div>
      </div>

      {topLink && (
        <div className="bg-gradient-to-r from-teal-500 to-cyan-400 rounded-2xl p-5 mb-8 text-white">
          <div className="flex items-center gap-2 mb-2">
            <BarChart2 className="w-4 h-4 text-teal-100" />
            <span className="text-sm font-medium text-teal-100">Top Performing Link</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="font-bold text-lg truncate">{topLink.shortUrl.replace(/^https?:\/\//, '')}</p>
              <p className="text-teal-100 text-sm truncate">{truncate(topLink.originalUrl, 60)}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-3xl font-extrabold">{topLink.clicks.toLocaleString()}</p>
              <p className="text-teal-100 text-xs">clicks</p>
            </div>
          </div>
        </div>
      )}

      {urls.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <BarChart2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No links created yet.</p>
          <p className="text-sm mt-1">Shorten your first URL to see stats here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-4 px-5 py-3 border-b border-gray-100 bg-gray-50">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Link</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Clicks</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Created</span>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">Open</span>
          </div>

          <div className="divide-y divide-gray-50">
            {urls.map(entry => {
              const pct = totalClicks > 0 ? (entry.clicks / totalClicks) * 100 : 0;
              return (
                <div key={entry.id} className="grid grid-cols-[1fr_auto_auto_auto] gap-x-4 items-center px-5 py-4 hover:bg-gray-50/50 transition-colors">
                  <div className="min-w-0">
                    <p className="text-teal-600 font-medium text-sm truncate">{entry.shortUrl.replace(/^https?:\/\//, '')}</p>
                    <p className="text-gray-400 text-xs truncate mt-0.5">{truncate(entry.originalUrl, 55)}</p>
                    <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-400 rounded-full transition-all"
                        style={{ width: `${Math.max(pct, 1)}%` }}
                      />
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-700 font-bold text-sm px-2.5 py-1 rounded-lg">
                      {entry.clicks.toLocaleString()}
                    </span>
                  </div>

                  <div className="text-right text-xs text-gray-400 whitespace-nowrap">
                    {formatDate(entry.createdAt)}
                  </div>

                  <div className="text-right">
                    <a
                      href={entry.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-7 h-7 inline-flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
