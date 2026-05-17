import { useNavigate } from "react-router-dom";
import type { Post } from "../types";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${className}`}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}

// ShadCN-style Button component
function Button({
  children,
  onClick,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "outline" | "ghost";
  className?: string;
}) {
  const variants = {
    default: "bg-violet-600 text-white hover:bg-violet-700",
    outline: "border border-violet-600 text-violet-600 hover:bg-violet-50",
    ghost: "text-violet-600 hover:bg-violet-50",
  };

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1 ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

// Badge component
function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${className}`}>
      {children}
    </span>
  );
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const navigate = useNavigate();

  return (
    <Card>
      <CardContent>
        <div className="flex items-center gap-2 mb-3">
          <Badge className="bg-violet-100 text-violet-700">{post.category}</Badge>
          <span className="text-xs text-gray-400">{post.readTime} menit baca</span>
        </div>
        <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {post.title}
        </h2>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-gray-700">{post.author}</p>
            <p className="text-xs text-gray-400">{post.date}</p>
          </div>
          {/* ShadCN-style Button */}
          <Button onClick={() => navigate(`/blog/${post.slug}`)}>
            Baca →
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
