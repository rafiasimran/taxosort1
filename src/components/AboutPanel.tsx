export function AboutPanel() {
  return (
    <section className="panel">
      <h1>Architecture & limitations</h1>
      <h2>React + TypeScript · Vite · Vercel Functions</h2>
      <p>
        Local input → deterministic rules → human review → filtered CSV/JSON. Private mode sends
        bounded input to an access-controlled server function; the provider credential remains in
        server environment variables.
      </p>
      <h3>Security boundary</h3>
      <p>
        Private AI is disabled unless a long access token, gateway key and model are configured. The
        endpoint validates response fields and IDs, limits requests to eight titles, times out after
        20 seconds and returns generic errors. A distributed rate limiter and provider spending cap
        are still needed for wider use.
      </p>
      <h3>Product limitations</h3>
      <p>
        Title-only classification is uncertain. No database, direct LMS integration, independent
        accuracy study or automatic learning outcome verification. The public local demo sends no
        titles to a provider. Results are held in browser memory; export before closing.
      </p>
    </section>
  );
}
