import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CompareTray from './components/CompareTray';
import CompareModal from './components/CompareModal';
import Home from './pages/Home';
import Listing from './pages/Listing';
import Details from './pages/Details';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import AdminRoute from './components/AdminRoute';

import { AuthProvider } from './context/AuthContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { CompareProvider } from './context/CompareContext';

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CompareProvider>
          <Router>
            <div className="flex flex-col min-h-screen bg-velocity-black text-white relative">
              <Navbar />
              
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/bikes" element={<Listing />} />
                  <Route path="/bikes/:id" element={<Details />} />
                  <Route path="/login" element={<Login />} />
                  <Route
                    path="/admin"
                    element={
                      <AdminRoute>
                        <AdminDashboard />
                      </AdminRoute>
                    }
                  />
                </Routes>
              </main>

              <Footer />
              
              {/* Global overlays for compared specs */}
              <CompareTray />
              <CompareModal />
            </div>
          </Router>
        </CompareProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}

export default App;
