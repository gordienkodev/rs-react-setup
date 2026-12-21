import { Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <main>
      <h1>Rick & Morty</h1>
      <Outlet />
    </main>
  );
}
