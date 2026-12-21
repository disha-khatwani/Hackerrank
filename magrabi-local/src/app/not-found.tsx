import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="empty-state">
      <h3>Page not found</h3>
      <p>This page is not part of the local replica.</p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  );
}
