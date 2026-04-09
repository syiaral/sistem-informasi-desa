import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { LogIn, ShieldCheck } from "lucide-react";
import { Button } from "../../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../components/ui/card";
import {
  loginWithGoogle,
  subscribeToAuthChanges,
  getCurrentUserProfile,
} from "../../services/authService";
import { toast } from "sonner";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges(async (user) => {
      if (user) {
        const profile = await getCurrentUserProfile(user.uid);
        if (profile?.role === "admin" || profile?.role === "editor") {
          navigate("/admin");
        }
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const profile = await loginWithGoogle();
      if (profile.role === "admin" || profile.role === "editor") {
        toast.success("Selamat datang di Dashboard Admin");
        navigate("/admin");
      } else {
        toast.error("Anda tidak memiliki akses ke panel admin");
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Gagal masuk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100-16rem)] flex items-center justify-center p-4 py-20">
      <Card className="w-full max-w-md border-none shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-2xl font-bold">
              Panel Admin Desa
            </CardTitle>
            <CardDescription>
              Silakan masuk menggunakan akun Google Anda untuk mengelola konten
              desa.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-amber-50 border border-amber-100 rounded-lg p-4 text-sm text-amber-800">
            <p className="font-semibold mb-1">Catatan:</p>
            <p>
              Akses ini hanya diperuntukkan bagi perangkat desa yang telah
              terdaftar sebagai Admin atau Editor.
            </p>
          </div>

          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-full h-12 bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:text-gray-900 font-semibold flex items-center justify-center gap-3"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/layout/google.svg"
              alt="Google"
              className="w-5 h-5"
            />
            {loading ? "Memproses..." : "Masuk dengan Google"}
          </Button>

          <div className="text-center">
            <Button
              variant="link"
              onClick={() => navigate("/")}
              className="text-gray-500 hover:text-emerald-600"
            >
              Kembali ke Beranda
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
