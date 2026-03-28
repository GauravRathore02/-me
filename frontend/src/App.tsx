import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { SectionPage } from './pages/SectionPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardPage />} />
            <Route
              path="gym"
              element={
                <SectionPage
                  title="Gym"
                  subtitle="Track consistency and focus on progressive overload."
                  items={['4 workouts this week', 'Protein target: 140g', 'Stretch for 10 minutes daily']}
                />
              }
            />
            <Route
              path="money"
              element={
                <SectionPage
                  title="Money"
                  subtitle="Stay aware of cash flow and savings goals."
                  items={['Review weekly expenses', 'Save 20% of income', 'No impulse buys this week']}
                />
              }
            />
            <Route
              path="routine"
              element={
                <SectionPage
                  title="Routine"
                  subtitle="Build habits that keep your day stable and productive."
                  items={['Wake up at 6:30', 'Plan top 3 tasks', 'Evening reflection for 5 minutes']}
                />
              }
            />
            <Route
              path="business"
              element={
                <SectionPage
                  title="Business"
                  subtitle="Keep consistent movement on growth and execution."
                  items={['Reach out to 3 leads', 'Ship 1 improvement', 'Track weekly revenue trend']}
                />
              }
            />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
