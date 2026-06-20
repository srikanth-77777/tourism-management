import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import LoginPage from './LoginPage';
import PersonalDashboard from './PersonalDashboard';
import BusinessDashboard from './BusinessDashboard';
import NotFound from './NotFound';

function PersonalDashboardWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      navigate('/error');
    }
  }, [id, navigate]);

  return id ? <PersonalDashboard /> : null;
}

function BusinessDashboardWrapper() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) {
      navigate('/error');
    }
  }, [id, navigate]);

  return id ? <BusinessDashboard /> : null;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/personal-dashboard/:id" element={<PersonalDashboardWrapper />} />
        <Route path="/business-dashboard/:id" element={<BusinessDashboardWrapper />} />
        <Route path="/error" element={<NotFound />} />
        {/* Catch-all route for missing or invalid paths */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
