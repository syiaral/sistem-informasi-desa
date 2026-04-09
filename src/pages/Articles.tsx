import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, Calendar, User, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { getArticles, getCategories } from "../services/articleService";
import { Article, Category } from "../types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function Articles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [articlesData, categoriesData] = await Promise.all([
          getArticles("published"),
          getCategories(),
        ]);
        setArticles(articlesData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredArticles = articles.filter((a) => {
    const matchesSearch = a.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || a.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Berita & Informasi Desa
        </h1>
        <p className="text-lg text-gray-600">
          Ikuti terus perkembangan terbaru, pengumuman resmi, dan kegiatan
          masyarakat di Desa Maju.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-12">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Cari berita..."
            className="pl-10 h-12 text-lg border-gray-200 focus:ring-emerald-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            className={selectedCategory === "all" ? "bg-emerald-600" : ""}
            onClick={() => setSelectedCategory("all")}
          >
            Semua
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              className={selectedCategory === cat.id ? "bg-emerald-600" : ""}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          [1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-4">
              <div className="aspect-video bg-gray-200 rounded-2xl animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
            </div>
          ))
        ) : filteredArticles.length > 0 ? (
          filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="border-none shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden rounded-2xl h-full flex flex-col">
                <Link
                  to={`/berita/${article.slug}`}
                  className="block overflow-hidden aspect-video relative"
                >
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
                    <span className="bg-white/90 backdrop-blur-sm text-emerald-700 text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                      {categories.find((c) => c.id === article.categoryId)
                        ?.name || "Berita"}
                    </span>
                  </div>
                </Link>
                <CardContent className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.createdAt?.seconds
                        ? format(
                            new Date(article.createdAt.seconds * 1000),
                            "d MMM yyyy",
                            { locale: id },
                          )
                        : "Baru"}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {article.authorName || "Admin"}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2 mb-3">
                    <Link to={`/berita/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-3 mb-6 flex-grow">
                    {article.excerpt ||
                      article.content.substring(0, 120) + "..."}
                  </p>
                  <Link
                    to={`/berita/${article.slug}`}
                    className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm group-hover:gap-3 transition-all"
                  >
                    Baca Selengkapnya <ArrowRight className="w-4 h-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <div className="max-w-xs mx-auto">
              <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-300" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                Tidak ada berita
              </h3>
              <p className="text-gray-500">
                Coba gunakan kata kunci lain atau pilih kategori yang berbeda.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
