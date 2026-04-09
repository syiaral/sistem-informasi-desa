import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Newspaper, Users, Map, Info } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { getArticles } from "../services/articleService";
import { Article } from "../types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function Home() {
  const [latestArticles, setLatestArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const articles = await getArticles("published");
        setLatestArticles(articles.slice(0, 3));
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const stats = [
    {
      label: "Penduduk",
      value: "3,452",
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Luas Wilayah",
      value: "12.5 km²",
      icon: Map,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Berita & Info",
      value: "150+",
      icon: Newspaper,
      color: "bg-orange-50 text-orange-600",
    },
    {
      label: "Layanan Publik",
      value: "24/7",
      icon: Info,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
            alt="Village Landscape"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
              Membangun Desa,{" "}
              <span className="text-emerald-400">Mensejahterakan</span> Bangsa
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Selamat datang di portal resmi Desa Maju. Temukan informasi
              terbaru mengenai pembangunan, layanan publik, dan potensi desa
              kami.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 h-14 px-8 text-lg"
              >
                <Link to="/berita">Lihat Berita</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 h-14 px-8 text-lg"
              >
                <Link to="/profil">Profil Desa</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div
                    className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center mb-4`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 font-medium">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest News Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Kabar Desa Terbaru
            </h2>
            <p className="text-gray-500">
              Informasi dan berita terkini seputar kegiatan desa kami.
            </p>
          </div>
          <Link
            to="/berita"
            className="hidden md:flex items-center gap-2 text-emerald-600 font-semibold hover:gap-3 transition-all"
          >
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="space-y-4">
                <div className="aspect-video bg-gray-200 rounded-2xl animate-pulse" />
                <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
              </div>
            ))
          ) : latestArticles.length > 0 ? (
            latestArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/berita/${article.slug}`}
                  className="group block space-y-4"
                >
                  <div className="relative aspect-video overflow-hidden rounded-2xl">
                    <img
                      src={
                        article.thumbnail ||
                        `https://picsum.photos/seed/${article.slug}/800/450`
                      }
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                        Berita
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 mb-2">
                      {article.createdAt?.seconds
                        ? format(
                            new Date(article.createdAt.seconds * 1000),
                            "d MMMM yyyy",
                            { locale: id },
                          )
                        : "Baru saja"}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mt-2 line-clamp-2">
                      {article.excerpt ||
                        article.content.substring(0, 100) + "..."}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
              <p className="text-gray-500">
                Belum ada berita yang diterbitkan.
              </p>
            </div>
          )}
        </div>

        <div className="mt-10 md:hidden">
          <Button
            asChild
            variant="outline"
            className="w-full border-emerald-600 text-emerald-600"
          >
            <Link to="/berita">Lihat Semua Berita</Link>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-900 rounded-3xl p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-800/50 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ada Pertanyaan atau Saran?
            </h2>
            <p className="text-emerald-100 text-lg mb-10">
              Kami selalu terbuka untuk mendengar masukan dari warga demi
              kemajuan desa kita bersama.
            </p>
            <Button
              size="lg"
              className="bg-white text-emerald-900 hover:bg-emerald-50 h-14 px-10 text-lg font-bold"
            >
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
