import type { Post } from "../types";

export const posts: Post[] = [
  {
    id: 1,
    title: "Mengenal React Router DOM",
    slug: "mengenal-react-router-dom",
    excerpt: "React Router adalah library untuk mengelola navigasi antar halaman di aplikasi React tanpa reload.",
    content: `React Router DOM adalah library populer untuk menangani routing di aplikasi React. Dengan React Router, kita bisa membuat aplikasi Single Page Application (SPA) yang memiliki banyak halaman tanpa reload.

Konsep utama React Router:
- **BrowserRouter** — membungkus seluruh aplikasi agar routing bisa bekerja
- **Routes & Route** — mendefinisikan path dan komponen yang ditampilkan
- **Link** — menggantikan tag <a> agar navigasi tidak reload halaman
- **useNavigate** — untuk navigasi secara programatik
- **useParams** — untuk mengambil parameter dari URL (dynamic route)

Dynamic Route memungkinkan kita membuat URL seperti /posts/:id atau /products/:slug yang bisa menerima nilai berbeda-beda.`,
    author: "Budi Santoso",
    date: "17 Mei 2026",
    category: "React",
    readTime: 5,
  },
  {
    id: 2,
    title: "Tailwind CSS: Utility-First Styling",
    slug: "tailwind-css-utility-first",
    excerpt: "Tailwind CSS adalah framework CSS yang menggunakan pendekatan utility-first untuk styling yang cepat dan konsisten.",
    content: `Tailwind CSS mengubah cara kita menulis CSS. Daripada membuat class CSS sendiri, kita langsung menggunakan utility class yang sudah disediakan.

Keunggulan Tailwind CSS:
- **Cepat** — tidak perlu berpindah file CSS
- **Konsisten** — design system sudah built-in
- **Responsive** — prefix sm:, md:, lg: untuk responsive design
- **Dark mode** — prefix dark: untuk dark mode
- **Customizable** — bisa extend tema di tailwind.config

Contoh utility class: flex, grid, p-4, m-2, text-lg, font-bold, rounded-xl, shadow-md, hover:bg-blue-500, dan masih banyak lagi.`,
    author: "Siti Rahayu",
    date: "16 Mei 2026",
    category: "CSS",
    readTime: 4,
  },
  {
    id: 3,
    title: "ShadCN UI: Component Library Modern",
    slug: "shadcn-ui-component-library",
    excerpt: "ShadCN UI adalah kumpulan komponen UI yang bisa dicopy langsung ke project kita, bukan diinstall sebagai dependency.",
    content: `ShadCN UI berbeda dari component library biasa. Kita tidak menginstallnya sebagai npm package, melainkan meng-copy source code komponennya langsung ke dalam project.

Keuntungan pendekatan ini:
- **Full control** — kode komponen ada di project kita, bisa dimodifikasi bebas
- **No lock-in** — tidak bergantung pada versi library
- **Lightweight** — hanya ambil komponen yang dibutuhkan
- **Customizable** — bisa ubah tampilan sesuai kebutuhan

Komponen yang sering dipakai: Button, Card, Input, Badge, Dialog, Dropdown, dan banyak lagi. Semua sudah styled dengan Tailwind CSS dan accessible secara default.`,
    author: "Ahmad Fauzi",
    date: "15 Mei 2026",
    category: "UI",
    readTime: 3,
  },
  {
    id: 4,
    title: "TypeScript untuk React Developer",
    slug: "typescript-untuk-react-developer",
    excerpt: "TypeScript menambahkan static typing ke JavaScript, membuat kode lebih aman dan mudah di-maintain.",
    content: `TypeScript adalah superset dari JavaScript yang menambahkan sistem tipe statis. Bagi React developer, TypeScript sangat membantu dalam menulis kode yang lebih aman.

Konsep TypeScript yang penting:
- **Interface** — mendefinisikan bentuk/shape dari object
- **Type** — alias untuk tipe data
- **Generic** — tipe yang fleksibel dan reusable
- **Union Type** — tipe yang bisa berupa salah satu dari beberapa tipe
- **Props typing** — mendefinisikan tipe props di komponen React

Dengan TypeScript, IDE bisa memberikan autocomplete yang lebih akurat dan error bisa terdeteksi sebelum runtime.`,
    author: "Dewi Kurnia",
    date: "14 Mei 2026",
    category: "TypeScript",
    readTime: 6,
  },
  {
    id: 5,
    title: "React Hooks yang Wajib Diketahui",
    slug: "react-hooks-wajib-diketahui",
    excerpt: "useState, useEffect, useContext, dan hooks lainnya adalah fondasi penting dalam pengembangan aplikasi React modern.",
    content: `React Hooks diperkenalkan di React 16.8 dan mengubah cara kita menulis komponen React. Dengan hooks, kita bisa menggunakan state dan fitur React lainnya tanpa class component.

Hooks yang paling sering dipakai:
- **useState** — untuk menyimpan state lokal komponen
- **useEffect** — untuk side effects seperti fetch data, subscribe events
- **useContext** — untuk mengakses nilai dari Context
- **useRef** — untuk menyimpan referensi DOM atau nilai yang tidak trigger re-render
- **useMemo** — untuk memoize hasil komputasi berat
- **useCallback** — untuk memoize fungsi agar tidak dibuat ulang tiap render

Custom hooks memungkinkan kita mengekstrak logika yang reusable ke dalam fungsi tersendiri.`,
    author: "Rizky Pratama",
    date: "13 Mei 2026",
    category: "React",
    readTime: 7,
  },
  {
    id: 6,
    title: "Vite: Build Tool Modern untuk Frontend",
    slug: "vite-build-tool-modern",
    excerpt: "Vite menawarkan development server yang sangat cepat dan build yang optimal untuk project frontend modern.",
    content: `Vite (dibaca 'veet') adalah build tool generasi berikutnya yang dirancang untuk pengembangan frontend modern. Dibuat oleh Evan You (creator Vue.js), Vite menawarkan pengalaman development yang jauh lebih cepat.

Keunggulan Vite:
- **Fast HMR** — Hot Module Replacement yang hampir instan
- **Native ESM** — memanfaatkan ES Modules browser secara langsung di development
- **Optimized build** — menggunakan Rollup untuk production build
- **Plugin ecosystem** — kompatibel dengan banyak plugin Rollup
- **TypeScript support** — built-in tanpa konfigurasi tambahan

Dengan Vite, waktu startup development server bisa dari menit menjadi detik bahkan milidetik.`,
    author: "Budi Santoso",
    date: "12 Mei 2026",
    category: "Tools",
    readTime: 4,
  },
];
