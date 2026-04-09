import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">
                D
              </div>
              <span className="text-xl font-bold text-white tracking-tight">DesaMaju</span>
            </div>
            <p className="text-gray-400 max-w-md mb-6">
              Sistem Informasi Desa Terpadu untuk mewujudkan tata kelola desa yang transparan, 
              akuntabel, dan informatif bagi seluruh masyarakat.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-emerald-500 transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-emerald-500 transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Kontak Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>Jl. Raya Desa No. 123, Kec. Makmur, Kab. Sejahtera</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>(021) 1234-5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>kontak@desamaju.id</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-emerald-500 transition-colors">Beranda</a></li>
              <li><a href="/berita" className="hover:text-emerald-500 transition-colors">Berita Desa</a></li>
              <li><a href="/profil" className="hover:text-emerald-500 transition-colors">Profil Desa</a></li>
              <li><a href="/pengumuman" className="hover:text-emerald-500 transition-colors">Pengumuman</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Pemerintah Desa Maju. Seluruh hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
