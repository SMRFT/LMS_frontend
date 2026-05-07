import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';
import Layout from './components/Layout';

// Pages
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Members from './pages/Members';
import Circulation from './pages/Circulation';
import GateEntry from './pages/GateEntry';
import AddBook from './pages/AddBook';
import AddMember from './pages/AddMember';
import Settings from './pages/Settings';
import Reports from './pages/Reports';

import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';

const ProtectedApp = () => {
  const { token, loading } = useAuth();

  if (loading) return null;

  return (
    <Router basename="/LMS/">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/*"
          element={
            token ? (
              <Layout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/members" element={<Members />} />
                  <Route path="/circulation" element={<Circulation />} />
                  <Route path="/gate" element={<GateEntry />} />
                  <Route path="/add-book" element={<AddBook />} />
                  <Route path="/add-member" element={<AddMember />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/reports" element={<Reports />} />
                </Routes>
              </Layout>
            ) : (
              <Login />
            )
          }
        />
      </Routes>
    </Router>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AuthProvider>
        <ProtectedApp />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
