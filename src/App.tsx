import { Route, Routes } from 'react-router';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import CharacterDetails from './ui/CharacterDetails';
import AboutPage from './pages/AboutPage';
import { NotFoundPage } from './pages/NotFoundPage';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route path="*" element={<NotFoundPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="/" element={<HomePage />}>
          <Route path="characters/:id" element={<CharacterDetails />} />
        </Route>
      </Route>
    </Routes>
  );
}
