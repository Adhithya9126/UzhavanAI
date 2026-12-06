import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

const Homepage = lazy(() => import('./pages/Homepage'));
const CropRecommendations = lazy(() => import('./pages/CropRecommendations'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Resources = lazy(() => import('./pages/Resources'));
const Chat = lazy(() => import('./pages/Chat'));
const Contact = lazy(() => import('./pages/Contact'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div role="status" className="p-8 text-center">Loading page...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Homepage />} />
            <Route path="recommendations" element={<CropRecommendations />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="resources" element={<Resources />} />
            <Route path="chat" element={<Chat />} />
            <Route path="contact" element={<Contact />} />
            <Route
              path="*"
              element={
                <section className="p-8 text-center">
                  <h1 className="text-3xl font-bold">Page not found</h1>
                  <p className="mt-2">The page you requested does not exist.</p>
                </section>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;