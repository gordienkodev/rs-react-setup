import { NavLink, Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <main>
      <h1>Rick & Morty</h1>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/about">About</NavLink>
      </nav>
      <Outlet />
    </main>
  );
}
