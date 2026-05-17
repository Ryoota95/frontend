import { useParams, useNavigate } from "react-router-dom";
import { posts } from "../data/posts";

export default function PostDetailPage() {
  // useParams mengambil nilai dari URL: /blog/:slug
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const post = posts.find((p) => p.slug === slug);

  // Jika post tidak ditemukan
  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-gray-700 mb-2">
          Artikel tidak ditemukan
        </h2>
        <p className="text-gray-400 mb-6">
          Slug <code className="text-violet-600">{slug}</code> tidak ada di database.
        </p>
        <button
          onClick={() => navigate("/blog")}
          className="bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 font-medium"
        >
          Kembali ke Blog
        </button>
      </div>
    );
  }

  // Related posts (kategori sama, bukan post ini sendiri)
  const relatedPosts = posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 2);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Back Button */}
      <button
        onClick={() => navigate("/blog")}
        className="text-sm text-violet-600 hover:text-violet-800 mb-6 flex items-center gap-1 font-medium"
      >
        ← Kembali ke Blog
      </button>

      {/* Header */}
      <div className="mb-8">
        <span className="text-xs bg-violet-100 text-violet-700 px-3 py-1 rounded-full font-medium">
          {post.category}
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mt-4 mb-3">
          {post.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <span>✍️ {post.author}</span>
          <span>📅 {post.date}</span>
          <span>⏱️ {post.readTime} menit baca</span>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-gray-200 mb-8" />

      {/* Content */}
      <div className="prose prose-gray max-w-none">
        {post.content.split("\n\n").map((paragraph, idx) => (
          <p key={idx} className="text-gray-700 leading-relaxed mb-4 text-base">
            {paragraph}
          </p>
        ))}
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Artikel Terkait
          </h3>
          <div className="flex flex-col gap-3">
            {relatedPosts.map((related) => (
              <button
                key={related.id}
                onClick={() => navigate(`/blog/${related.slug}`)}
                className="text-left p-4 rounded-xl border border-gray-200 hover:border-violet-300 hover:bg-violet-50 transition-colors"
              >
                <p className="font-semibold text-gray-800 text-sm">
                  {related.title}
                </p>
                <p className="text-gray-400 text-xs mt-1">{related.excerpt}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
