'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{ padding: '50px', color: 'white', backgroundColor: '#1A1A1A', minHeight: '100vh' }}>
      <h1>Something went wrong!</h1>
      <p>{error.message}</p>
      <button onClick={reset} style={{ padding: '10px 20px', marginTop: '20px' }}>
        Try again
      </button>
    </div>
  );
}

