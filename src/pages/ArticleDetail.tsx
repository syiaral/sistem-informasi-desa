import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Calendar, User, ArrowLeft, Share2, Eye, Tag } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { getArticleBySlug, getCategories } from "../services/articleService";
import { Article, Category } from "../types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) return;
      try {
        const [articleData, categoriesData] = await Promise.all([
          getArticleBySlug(slug),
          getCategories(),
        ]);
        if (!articleData) {
          navigate("/berita");
          return;
        }
        setArticle(articleData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Error fetching article:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [slug, navigate]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-8">
        <div className="h-4 bg-gray-200 rounded w-24 animate-pulse" />
        <div className="h-12 bg-gray-200 rounded w-3/4 animate-pulse" />
        <div className="aspect-video bg-gray-200 rounded-3xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
        </div>
      </div>
    );
  }

  if (!article) return null;

  const category = categories.find((c) => c.id === article.categoryId);

  return (
    <article className="pb-20">
      {/* Header Section */}
      <div className="bg-gray-50 border-b border-gray-100 py-12 mb-12">
        <div className="max-w-4xl mx-auto px-4">
          <Link
            to="/berita"
            className="inline-flex items-center gap-2 text-emerald-600 font-semibold mb-8 hover:gap-3 transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali ke Berita
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {category?.name || "Berita"}
              </span>
              <span className="text-gray-400">•</span>
              <span className="text-gray-500 text-sm flex items-center gap-1">
                <Eye className="w-4 h-4" /> {article.viewCount} kali dilihat
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                  {article.authorName?.charAt(0) || "A"}
                </div>
                <div>
                  <div className="text-gray-900 font-semibold text-sm">
                    {article.authorName || "Admin"}
                  </div>
                  <div className="text-xs">Penulis</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div className="text-sm">
                  {article.createdAt?.seconds
                    ? format(
                        new Date(article.createdAt.seconds * 1000),
                        "d MMMM yyyy",
                        { locale: id },
                      )
                    : "Baru saja"}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl shadow-emerald-900/10"
        >
          <img
            src={
              article.thumbnail ||
              `https://picsum.photos/seed/${article.slug}/1200/675`
            }
            alt={article.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="prose prose-lg prose-emerald max-w-none">
          {article.content.split("\n").map((paragraph, i) => (
            <p key={i} className="text-gray-700 leading-relaxed mb-6 text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-500">Kategori:</span>
            <Link
              to="/berita"
              className="text-sm font-bold text-emerald-600 hover:underline"
            >
              {category?.name || "Umum"}
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-500">Bagikan:</span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full hover:bg-emerald-50 hover:text-emerald-600"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
