import Link from 'next/link';

export const metadata = { title: 'Page not found · Aeverion', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="s w">
      <div className="wrap" style={{ paddingTop: 'calc(var(--hd) + 40px)' }}>
        <h1 className="h2">This page could not be found.</h1>
        <p className="lead">It may have moved, or the address may be mistyped.</p>
        <p style={{ marginTop: 24 }}>
          <Link className="btn dk" href="/">Back to home</Link>
        </p>
      </div>
    </section>
  );
}
