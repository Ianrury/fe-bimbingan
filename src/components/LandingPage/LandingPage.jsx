import React, { useState } from 'react';
import { Menu, X, ChevronLeft, ChevronRight, BookOpen, Users, Award, Target, CheckCircle, Star, Clock, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const programs = [
    { 
      id: 1, 
      title: 'Bimbingan UTBK',
      description: 'Persiapan lengkap menghadapi UTBK dengan materi terlengkap',
      icon: <BookOpen className="w-full h-full" />
    },
    { 
      id: 2, 
      title: 'Bimbingan CPNS',
      description: 'Raih impian menjadi PNS dengan bimbingan terpadu',
      icon: <Target className="w-full h-full" />
    },
    { 
      id: 3, 
      title: 'Bimbingan Sekolah',
      description: 'Tingkatkan prestasi akademik dengan mentor berpengalaman',
      icon: <Award className="w-full h-full" />
    },
    { 
      id: 4, 
      title: 'Kelas Privat',
      description: 'Pembelajaran personal sesuai kebutuhan siswa',
      icon: <Users className="w-full h-full" />
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Putri',
      achievement: 'Lolos SNBT 2024',
      university: 'Universitas Indonesia',
      text: 'Bimbel terbaik! Materi lengkap dan mentor sangat membantu saya lolos PTN impian.',
      rating: 5
    },
    {
      name: 'Ahmad Rizki',
      achievement: 'Lolos CPNS 2024',
      university: 'Kementerian Keuangan',
      text: 'Metode pembelajaran yang efektif dan efisien. Sangat recommended!',
      rating: 5
    },
    {
      name: 'Dini Oktavia',
      achievement: 'Juara 1 Olimpiade',
      university: 'SMA Negeri 3',
      text: 'Berkat bimbingan yang intensif, saya berhasil meraih juara olimpiade matematika.',
      rating: 5
    }
  ];

  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Mentor Berpengalaman',
      description: 'Tim pengajar lulusan PTN terbaik'
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: 'Materi Lengkap',
      description: 'Modul dan soal terupdate setiap tahun'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Jadwal Fleksibel',
      description: 'Pilih waktu belajar sesuai kebutuhanmu'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Progress Tracking',
      description: 'Pantau perkembangan belajar real-time'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Tryout Berkala',
      description: 'Simulasi ujian dengan sistem terbaru'
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: 'Garansi Lulus',
      description: 'Berhasil atau uang kembali 100%'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(programs.length / getItemsPerSlide()));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(programs.length / getItemsPerSlide())) % Math.ceil(programs.length / getItemsPerSlide()));
  };

  const getItemsPerSlide = () => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 4;
  };

  return (
    <div className="min-h-screen bg-[#F3F6F7]">
      {/* Promo Banner */}
      <div className="bg-gradient-to-r from-[#FDA521] via-[#0A7273] to-[#033043] text-white py-2 text-center text-sm sm:text-base font-medium animate-pulse">
        🎉 Promo Spesial! Diskon 50% untuk 100 pendaftar pertama! Daftar sekarang! 🎉
      </div>

      {/* Header/Navigation - Floating */}
      <header className="sticky top-4 z-50 px-4 sm:px-6 lg:px-8">
        <nav className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-200">
          <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4">
            {/* Logo with Badge */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#033043] to-[#0A7273] rounded-xl flex items-center justify-center shadow-lg transform hover:scale-110 transition">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#FDA521] rounded-full border-2 border-white"></div>
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold text-[#033043] block leading-tight">BimbelKu</span>
                <span className="text-xs text-[#0A7273] font-medium hidden sm:block">Bimbel #1 Terpercaya</span>
              </div>
            </div>

            {/* Desktop Menu with Hover Effects */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8">
              <a href="#home" className="relative text-gray-700 hover:text-[#033043] transition font-medium group">
                Beranda
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDA521] group-hover:w-full transition-all"></span>
              </a>
              <a href="#program" className="relative text-gray-700 hover:text-[#033043] transition font-medium group">
                Program
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDA521] group-hover:w-full transition-all"></span>
              </a>
              <a href="#tentang" className="relative text-gray-700 hover:text-[#033043] transition font-medium group">
                Tentang
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDA521] group-hover:w-full transition-all"></span>
              </a>
              <a href="#testimoni" className="relative text-gray-700 hover:text-[#033043] transition font-medium group">
                Testimoni
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDA521] group-hover:w-full transition-all"></span>
              </a>
              <a href="#kontak" className="relative text-gray-700 hover:text-[#033043] transition font-medium group">
                Kontak
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FDA521] group-hover:w-full transition-all"></span>
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <button className="hidden lg:block bg-white border-2 border-[#033043] text-[#033043] px-4 xl:px-6 py-2 rounded-full font-semibold hover:bg-[#033043] hover:text-white transition shadow-md text-sm xl:text-base">
                Hubungi Kami
              </button>
              <button className="bg-gradient-to-r from-[#FDA521] to-[#e89510] text-white px-4 xl:px-6 py-2 rounded-full font-semibold hover:shadow-xl transition transform hover:scale-105 shadow-md text-sm xl:text-base flex items-center gap-2">
                <span>Daftar Sekarang</span>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </button>
            </div>

            {/* Mobile menu button with animation */}
            <button
              className="lg:hidden p-2 text-[#033043] hover:bg-gray-100 rounded-lg transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu with Animation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 bg-white rounded-b-2xl">
              <div className="px-4 py-4 space-y-3">
                <a href="#home" className="flex items-center justify-between py-3 px-4 text-gray-700 hover:bg-[#E9E3D5] rounded-lg font-medium transition">
                  <span>Beranda</span>
                  <ChevronRight size={18} />
                </a>
                <a href="#program" className="flex items-center justify-between py-3 px-4 text-gray-700 hover:bg-[#E9E3D5] rounded-lg font-medium transition">
                  <span>Program</span>
                  <ChevronRight size={18} />
                </a>
                <a href="#tentang" className="flex items-center justify-between py-3 px-4 text-gray-700 hover:bg-[#E9E3D5] rounded-lg font-medium transition">
                  <span>Tentang</span>
                  <ChevronRight size={18} />
                </a>
                <a href="#testimoni" className="flex items-center justify-between py-3 px-4 text-gray-700 hover:bg-[#E9E3D5] rounded-lg font-medium transition">
                  <span>Testimoni</span>
                  <ChevronRight size={18} />
                </a>
                <a href="#kontak" className="flex items-center justify-between py-3 px-4 text-gray-700 hover:bg-[#E9E3D5] rounded-lg font-medium transition">
                  <span>Kontak</span>
                  <ChevronRight size={18} />
                </a>
                <div className="pt-2 space-y-2">
                  <button className="w-full bg-white border-2 border-[#033043] text-[#033043] px-6 py-3 rounded-full font-semibold hover:bg-[#033043] hover:text-white transition">
                    Hubungi Kami
                  </button>
                  <button className="w-full bg-gradient-to-r from-[#FDA521] to-[#e89510] text-white px-6 py-3 rounded-full font-semibold hover:shadow-xl transition shadow-md flex items-center justify-center gap-2">
                    <span>Daftar Sekarang</span>
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 mt-4">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Hero Image */}
          <div className="order-2 md:order-1">
            <div className="relative w-full aspect-square bg-gradient-to-br from-[#0A7273] to-[#033043] rounded-3xl shadow-2xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <BookOpen className="w-24 h-24 mx-auto mb-4 opacity-20" />
                  <div className="text-6xl font-bold opacity-10">95%</div>
                  <div className="text-xl mt-2 opacity-20">Tingkat Kelulusan</div>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="order-1 md:order-2 space-y-6">
            <div className="inline-block bg-[#FDA521] text-white px-6 py-2 rounded-full text-sm font-semibold">
              #1 Bimbingan Belajar Terpercaya
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#033043] leading-tight">
              Raih Impianmu Bersama Kami
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              Bimbingan belajar terpercaya dengan metode pembelajaran efektif, mentor berpengalaman, dan track record terbukti mengantarkan ribuan siswa mencapai impian mereka.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#FDA521] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#e89510] transition shadow-lg text-lg">
                Mulai Belajar
              </button>
              <button className="bg-white border-2 border-[#033043] text-[#033043] px-8 py-4 rounded-lg font-semibold hover:bg-[#033043] hover:text-white transition text-lg">
                Konsultasi Gratis
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-[#033043]">10K+</div>
                <div className="text-sm text-gray-600">Siswa Lulus</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#033043]">95%</div>
                <div className="text-sm text-gray-600">Tingkat Lulus</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-[#033043]">15+</div>
                <div className="text-sm text-gray-600">Tahun Pengalaman</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Carousel Section */}
      <section id="program" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-[#E9E3D5] rounded-3xl p-6 sm:p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#033043] mb-4">
              Program Bimbingan Kami
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Pilih program yang sesuai dengan kebutuhan dan tujuan belajarmu
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {programs.map((program) => (
                  <div key={program.id} className="bg-[#0A7273] rounded-2xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-2 cursor-pointer group">
                    <div className="text-white mb-4 w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition">
                      {program.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{program.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">{program.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 lg:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-2xl font-bold text-[#033043]">500+</div>
              <div className="text-sm text-gray-600">Materi Lengkap</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-2xl font-bold text-[#033043]">50+</div>
              <div className="text-sm text-gray-600">Mentor Expert</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-2xl font-bold text-[#033043]">100+</div>
              <div className="text-sm text-gray-600">Tryout</div>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
              <div className="text-2xl font-bold text-[#033043]">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoni" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="bg-[#E9E3D5] rounded-3xl p-6 sm:p-8 lg:p-12 shadow-lg">
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#033043] mb-4">
              Cerita Sukses Siswa Kami
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Bergabunglah dengan ribuan siswa yang telah mencapai impian mereka
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((testimonial, idx) => (
              <div key={idx} className="bg-[#0A7273] rounded-2xl p-6 shadow-md hover:shadow-xl transition">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#FDA521] fill-current" />
                  ))}
                </div>
                <p className="text-white/90 mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div className="border-t border-white/20 pt-4">
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-sm text-white/70">{testimonial.achievement}</div>
                  <div className="text-sm text-[#FDA521]">{testimonial.university}</div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Additional Testimonial Card with Details */}
          <div className="mt-6 bg-[#033043] rounded-2xl p-6 shadow-md">
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-[#FDA521] rounded-full flex items-center justify-center">
                  <Award className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-bold text-white mb-2">Prestasi Gemilang 2024</h3>
                <p className="text-white/80 leading-relaxed">
                  Lebih dari 2000 siswa kami berhasil lolos PTN dan CPNS favorit tahun ini. Bergabunglah dan raih kesuksesan bersama kami!
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <div className="w-12 h-12 bg-[#FDA521] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div className="w-12 h-12 bg-[#FDA521] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="tentang" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#033043] mb-4">
            Kenapa Memilih Kami?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Keunggulan yang membuat kami menjadi pilihan terbaik untuk masa depanmu
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Left Column - Features */}
          <div className="space-y-4">
            {features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="bg-[#E9E3D5] rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition group cursor-pointer">
                <div className="w-14 h-14 bg-[#033043] rounded-lg flex-shrink-0 flex items-center justify-center text-white group-hover:bg-[#0A7273] transition">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#033043] mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="relative bg-gradient-to-br from-[#0A7273] to-[#033043] rounded-3xl aspect-[3/4] shadow-xl overflow-hidden">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
              <Target className="w-20 h-20 mb-6 opacity-20" />
              <h3 className="text-3xl font-bold mb-4 text-center">Metode Terbukti Efektif</h3>
              <p className="text-center text-white/80 leading-relaxed">
                Sistem pembelajaran terstruktur yang telah membantu ribuan siswa mencapai target mereka
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4 w-full">
                <div className="text-center">
                  <div className="text-3xl font-bold">A+</div>
                  <div className="text-sm opacity-80">Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">100%</div>
                  <div className="text-sm opacity-80">Trusted</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Features */}
          <div className="space-y-4">
            {features.slice(3, 6).map((feature, idx) => (
              <div key={idx} className="bg-[#E9E3D5] rounded-xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition group cursor-pointer">
                <div className="w-14 h-14 bg-[#033043] rounded-lg flex-shrink-0 flex items-center justify-center text-white group-hover:bg-[#0A7273] transition">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-[#033043] mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="kontak" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 pb-20">
        <div className="bg-gradient-to-r from-[#033043] to-[#0A7273] rounded-3xl p-8 sm:p-12 lg:p-16 text-center shadow-2xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Siap Memulai Perjalananmu?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Daftar sekarang dan dapatkan konsultasi gratis dengan tim ahli kami. Raih impianmu bersama ribuan siswa sukses lainnya!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-[#FDA521] text-white px-10 py-4 rounded-full font-bold hover:bg-[#e89510] transition shadow-lg text-lg w-full sm:w-auto">
              Daftar Gratis Sekarang
            </button>
            <button className="bg-white text-[#033043] px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg text-lg w-full sm:w-auto">
              Hubungi Kami
            </button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-white/80 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#FDA521]" />
              <span>Gratis Konsultasi</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#FDA521]" />
              <span>Garansi Uang Kembali</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-[#FDA521]" />
              <span>Trial Class Gratis</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#033043] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#FDA521] rounded-full flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">BimbelKu</span>
            </div>
            <p className="text-white/70 text-sm text-center sm:text-right">
              © 2025 BimbelKu. Wujudkan Impianmu Bersama Kami.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}