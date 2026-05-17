import { useNavigate } from "react-router-dom";

export default function AboutPage() {
  const navigate = useNavigate();

  const team = [
    { name: "Budi Santoso", role: "React Developer", emoji: "👨‍💻" },
    { name: "Siti Rahayu", role: "UI/UX Designer", emoji: "👩‍🎨" },
    { name: "Ahmad Fauzi", role: "TypeScript Engineer", emoji: "👨‍🔧" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Tentang DevBlog
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          DevBlog adalah platform berbagi pengetahuan seputar dunia frontend
          development, khususnya React, TypeScript, dan ekosistem modern.
        </p>
      </div>

      {/* Mission */}
      <div className="bg-violet-50 rounded-2xl p-8 mb-10">
        <h2 className="text-xl font-bold text-violet-800 mb-3">🎯 Misi Kami</h2>
        <p className="text-violet-700 leading-relaxed">
          Menyediakan konten berkualitas dalam bahasa Indonesia agar developer
          lokal bisa terus berkembang dan mengikuti perkembangan teknologi
          frontend dengan mudah dan menyenangkan.
        </p>
      </div>

      {/* Tech Stack */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          🛠️ Tech Stack Blog Ini
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["React 19", "TypeScript", "Tailwind CSS", "React Router", "Vite", "ShadCN UI"].map(
            (tech) => (
              <div
                key={tech}
                className="bg-white border border-gray-200 rounded-xl p-4 text-center shadow-sm"
              >
                <p className="text-sm font-semibold text-gray-700">{tech}</p>
              </div>
            )
          )}
        </div>
      </div>

      {/* Team */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-gray-800 mb-4">👥 Tim Kami</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="text-4xl mb-3 block">{member.emoji}</span>
              <p className="font-bold text-gray-800">{member.name}</p>
              <p className="text-sm text-gray-400 mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={() => navigate("/blog")}
          className="bg-violet-600 text-white px-6 py-3 rounded-lg hover:bg-violet-700 font-medium transition-colors"
        >
          Mulai Membaca →
        </button>
      </div>
    </div>
  );
}
