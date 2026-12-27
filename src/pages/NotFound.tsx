import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found | FreshTech Solutions LLC', 'This page does not exist.', '/');

  return (
    <section className="pt-48 pb-32 px-4 text-center">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Page not found</h1>
      <p className="text-gray-600 mb-8">The page you are looking for does not exist or has moved.</p>
      <Link
        to="/"
        className="inline-flex bg-[#0057B8] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#003d82] transition-colors"
      >
        Back to Home
      </Link>
    </section>
  );
}
