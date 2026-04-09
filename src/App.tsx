import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import * as React from "react";
import { useState, useEffect } from "react";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Dashboard from "./pages/Admin/Dashboard";
import Login from "./pages/Admin/Login";
import {
  subscribeToAuthChanges,
  getCurrentUserProfile,
} from "./services/authService";
import { UserProfile } from "./types";

export default function App() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (u) => {
      setUser(u);
      if (u) {
        const p = await getCurrentUserProfile(u.uid);
        setProfile(p);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const ProtectedRoute = ({
    children,
    roles,
  }: {
    children: React.ReactNode;
    roles?: string[];
  }) => {
    if (loading)
      return (
        <div className="min-h-screen flex items-center justify-center">
          Memuat...
        </div>
      );
    if (!user) return <Navigate to="/admin/login" />;
    if (roles && profile && !roles.includes(profile.role))
      return <Navigate to="/" />;
    return <>{children}</>;
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <main className="grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/berita" element={<Articles />} />
            <Route path="/berita/:slug" element={<ArticleDetail />} />
            <Route
              path="/profil"
              element={
                <div className="p-20 text-center">
                  Halaman Profil Desa (Segera Hadir)
                </div>
              }
            />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<Login />} />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute roles={["admin", "editor"]}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}
