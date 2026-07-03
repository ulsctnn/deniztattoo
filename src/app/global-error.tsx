'use client';

import { useEffect } from 'react';

// Root-level safety net. Anything that throws inside RootLayout's own tree
// (e.g. a provider that wraps the whole app) previously took down the entire
// page with no UI at all â€” this at least gives the visitor a way back in.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="tr">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        <div
          style={{
            minHeight: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            padding: '2rem',
            textAlign: 'center',
            background: '#FFEDFA',
            color: '#2B2B2B',
          }}
        >
          <p style={{ fontSize: '1.1rem' }}>Bir şeyler ters gitti.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '999px',
              border: 'none',
              background: '#EC7FA9',
              color: 'white',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Tekrar dene
          </button>
        </div>
      </body>
    </html>
  );
}
