import { useNavigate } from "react-router-dom";
import { posts } from "../data/posts";
import PostCard from "../components/PostCard";

// ShadCN-style Button
function Button({ children, onClick, variant = "default" }: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "outline";
}) {
  const variants = {
    default: "bg-violet-600 text-white hover:bg-violet-700",
    outline: "border border-violet-600 text-violet-600 hover:bg-violet-50",
  };
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const latestPosts = posts.slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Hero Section */}
      <div className="text-center mb-14">
        <span className="text-5xl mb-4 block">✍️</span>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Selamat Datang di{" "}
          <span className="text-violet-700">DevBlog</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto mb-8">
          Tempat berbagi ilmu seputar React, TypeScript, dan ekosistem frontend modern.
        </p>
        <div className="flex gap-3 justify-center">
          {/* ShadCN-style Button */}
          <Button onClick={() => navigate("/blog")}>Lihat Semua Post</Button>
          <Button variant="outline" onClick={() => navigate("/about")}>
            Tentang Kami
          </Button>
        </div>
      </div>

      {/* Latest Posts */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Post Terbaru
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Button variant="outline" onClick={() => navigate("/blog")}>
            Lihat Semua Post →
          </Button>
        </div>
      </div>
    </div>
  );
}
