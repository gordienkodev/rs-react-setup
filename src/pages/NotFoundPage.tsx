import { Link } from 'react-router';

export const NotFoundPage = () => {
  return (
    <main>
      <h2>404 — Page Not Found</h2>

      <p>The page you are looking for does not exist or has been moved.</p>

      <Link to="/">Back to Character Catalog</Link>
    </main>
  );
};
