import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/header";
import Footer from "./components/Footer";
import Index from "./pages/index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Categories from "./pages/Categories";   
import AdminPanel from "./pages/AdminPanel";   
import Flashcards from "./pages/Flashcards";   
import ProtectedRoute from "./components/ProtectedRoute"; 

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Always visible Header */}
      <Header />

      {/* Routes */}
      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/categories"
            element={
              <ProtectedRoute>
                <Categories /> {/* Locked/Unlocked categories */}
              </ProtectedRoute>
            }
          />

          <Route
            path="/flashcards/:category"
            element={
              <ProtectedRoute>
                <Flashcards /> {/* Flashcards page */}
              </ProtectedRoute>
            }
          />

          {/* Admin Only Route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminPanel /> {/* Admin Dashboard */}
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {/* Always visible Footer */}
      <Footer />
    </div>
  );
};

export default App;
