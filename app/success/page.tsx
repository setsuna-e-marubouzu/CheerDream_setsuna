'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [loading, setLoading] = useState(true);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError('Invalid session');
      setLoading(false);
      return;
    }

    const fetchDownloadUrl = async () => {
      try {
        // In a real implementation, you would:
        // 1. Verify the session with Stripe
        // 2. Get the payment intent ID
        // 3. Call /api/cloudinary/signed-url with the payment intent ID
        // 4. Display the download link

        setError('Download link generation requires full Stripe integration');
      } catch (err) {
        setError('Failed to generate download link');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDownloadUrl();
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">Payment Successful</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          {loading ? (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
              <p className="text-gray-600">Processing your order...</p>
            </div>
          ) : error ? (
            <div className="text-center">
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-800">{error}</p>
              </div>
              <p className="text-gray-600 mb-6">
                Your payment has been received. You will receive a download link via email shortly.
              </p>
              <Link
                href="/"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                Back to Home
              </Link>
            </div>
          ) : (
            <div className="text-center">
              <div className="mb-6">
                <svg
                  className="mx-auto h-12 w-12 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Thank you for your purchase!
              </h2>
              <p className="text-gray-600 mb-6">
                Your download link is ready. You can access it for 24 hours.
              </p>
              {downloadUrl && (
                <a
                  href={downloadUrl}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors mb-4"
                >
                  Download Content
                </a>
              )}
              <div className="mt-6">
                <Link
                  href="/"
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
