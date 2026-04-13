import { useState } from 'react';
import { Copy, Check, QrCode, ExternalLink, MousePointerClick, X } from 'lucide-react';
import type { UrlEntry } from '../lib/urlService';

interface UrlCardProps {
  entry: UrlEntry;
  highlight?: boolean;
}

function QRModal({ url, onClose }: { url: string; onClose: () => void }) {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(url)}&margin=16&color=0f766e&bgcolor=ffffff`;

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 text-lg">QR Code</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center p-2">
          <img
            src={qrUrl}
            alt="QR Code"
            className="w-full max-w-[280px] rounded-lg"
          />
        </div>

        <p className="text-xs text-center text-gray-400 mt-3 break-all">{url}</p>

        <a
          href={qrUrl}
          download="qrcode.png"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 w-full flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-600 text-white font-medium py-2.5 rounded-xl transition-colors text-sm"
        >
          Download QR Code
        </a>
      </div>
    </div>
  );
}

export default function UrlCard({ entry, highlight = false }: UrlCardProps) {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(entry.shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  }

  function truncate(str: string, max: number): string {
    return str.length > max ? str.slice(0, max) + '...' : str;
  }

  return (
    <>
      {showQR && <QRModal url={entry.shortUrl} onClose={() => setShowQR(false)} />}

      <div
        className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
          highlight
            ? 'border-teal-300 shadow-lg shadow-teal-100 ring-2 ring-teal-200'
            : 'border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200'
        }`}
      >
        {highlight && (
          <div className="bg-teal-500 text-white text-xs font-semibold text-center py-1.5 tracking-wide uppercase">
            Just created
          </div>
        )}

        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <a
                  href={entry.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-600 font-semibold text-lg hover:text-teal-700 transition-colors truncate"
                >
                  {entry.shortUrl.replace(/^https?:\/\//, '')}
                </a>
                <ExternalLink className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              </div>
              <p className="text-gray-400 text-sm truncate" title={entry.originalUrl}>
                {truncate(entry.originalUrl, 60)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 bg-gray-50 rounded-xl px-3 py-2 shrink-0">
              <MousePointerClick className="w-4 h-4 text-teal-500" />
              <span className="font-bold text-gray-800 text-lg leading-none">{entry.clicks}</span>
              <span className="text-gray-400 text-xs leading-none">clicks</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">{formatDate(entry.createdAt)}</span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowQR(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-800 transition-all text-sm font-medium"
              >
                <QrCode className="w-3.5 h-3.5" />
                QR Code
              </button>

              <button
                onClick={handleCopy}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  copied
                    ? 'bg-teal-500 text-white border border-teal-500'
                    : 'bg-teal-500 hover:bg-teal-600 text-white border border-teal-500'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
