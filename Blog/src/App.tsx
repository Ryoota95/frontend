import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BlogPage from "./pages/BlogPage";
import PostDetailPage from "./pages/PostDetailPage";
import AboutPage from "./pages/AboutPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          {/* Basic Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Dynamic Route - :slug berubah sesuai artikel */}
          <Route path="/blog/:slug" element={<PostDetailPage />} />

          {/* Fallback 404 */}
          <Route
            path="*"
            element={
              <div className="text-center py-20">
                <p className="text-5xl mb-4">404</p>
                <p className="text-gray-500">Halaman tidak ditemukan</p>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
