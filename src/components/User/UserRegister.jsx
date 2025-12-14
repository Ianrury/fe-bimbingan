import { useState } from 'react';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export default function UserRegister() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Password tidak cocok!');
      return;
    }
    if (!agreeTerms) {
      alert('Anda harus menyetujui syarat dan ketentuan');
      return;
    }
    console.log('Register data:', formData);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden">
      {/* Logo - Fixed Top Left */}
      <div className="absolute top-4 md:top-8 left-4 md:left-8 flex items-center gap-2 z-10">
        <div className="w-10 h-10 bg-teal-700 rounded-lg flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold text-gray-900">BimbelKu</h1>
          <p className="text-xs text-teal-700">Bimbel #1 Terpercaya</p>
        </div>
      </div>

      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Side - Register Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 pt-20 lg:pt-8">
          <div className="w-full max-w-md">
            {/* Welcome Text */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Daftar Akun</h2>
              <p className="text-sm md:text-base text-gray-600">Mulai perjalanan belajar Anda bersama BimbelKu</p>
            </div>

            {/* Register Form */}
            <div className="space-y-3 md:space-y-4">
              {/* Full Name Input */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nama Lengkap
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="siswa@bimbelku.com"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Phone Input */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Nomor Telepon
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="08123456789"
                  className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Minimal 8 karakter"
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition pr-10 md:pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password Input */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Konfirmasi Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Ulangi password"
                    className="w-full px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition pr-10 md:pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
              </div>

              {/* Terms & Conditions */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 text-teal-700 border-gray-300 rounded focus:ring-teal-700 flex-shrink-0"
                />
                <label htmlFor="terms" className="text-xs md:text-sm text-gray-700">
                  Saya menyetujui{' '}
                  <button className="text-teal-700 hover:text-teal-800 font-medium">
                    Syarat dan Ketentuan
                  </button>
                  {' '}serta{' '}
                  <button className="text-teal-700 hover:text-teal-800 font-medium">
                    Kebijakan Privasi
                  </button>
                </label>
              </div>

              {/* Register Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 md:py-3 rounded-lg transition duration-200 mt-2 text-sm md:text-base"
              >
                Daftar Sekarang
              </button>

              {/* Divider */}
              <div className="relative my-4 md:my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-xs md:text-sm">
                  <span className="px-4 bg-gray-50 text-gray-500">Atau Daftar Dengan</span>
                </div>
              </div>

              {/* Social Register Buttons */}
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-3 md:px-4 py-2.5 md:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-xs md:text-sm font-medium text-gray-700">Google</span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-3 md:px-4 py-2.5 md:py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <svg className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  <span className="text-xs md:text-sm font-medium text-gray-700">Facebook</span>
                </button>
              </div>

              {/* Login Link */}
              <p className="text-center text-xs md:text-sm text-gray-600 mt-4 md:mt-6">
                Sudah Punya Akun?{' '}
                <Link to="/login" className="text-teal-700 hover:text-teal-800 font-medium">
                <button className="text-teal-700 hover:text-teal-800 font-medium">
                  Masuk Sekarang
                </button>
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Info Panel */}
        <div className="w-full lg:w-1/2 bg-gradient-to-br from-teal-700 to-teal-900 m-2 sm:p-8 md:p-12 flex items-center justify-center min-h-screen lg:min-h-0 rounded-xl">
          <div className="max-w-lg text-white w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Bergabung dengan 10,000+ Siswa Sukses
            </h2>
            <p className="text-base md:text-lg text-teal-100 mb-6 md:mb-8">
              Dapatkan akses ke materi berkualitas, mentor berpengalaman, dan komunitas belajar 
              yang akan membantu Anda mencapai target akademik.
            </p>

            {/* Benefits List */}
            <div className="space-y-3 md:space-y-4 mt-8 md:mt-12">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-base md:text-lg">Materi Lengkap & Terstruktur</div>
                  <div className="text-teal-200 text-xs md:text-sm">Akses ke semua materi UTBK, CPNS, dan Sekolah</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-base md:text-lg">Mentor Berpengalaman</div>
                  <div className="text-teal-200 text-xs md:text-sm">Bimbingan langsung dari mentor terbaik</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-base md:text-lg">Track Record Terbukti</div>
                  <div className="text-teal-200 text-xs md:text-sm">95% tingkat kelulusan siswa kami</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 md:w-6 md:h-6 bg-orange-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 md:w-4 md:h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div>
                  <div className="font-semibold text-base md:text-lg">Fleksibel & Online</div>
                  <div className="text-teal-200 text-xs md:text-sm">Belajar kapan saja, dimana saja</div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 md:gap-6 mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white border-opacity-20">
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">10K+</div>
                <div className="text-teal-200 text-xs md:text-sm">Siswa Lulus</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">95%</div>
                <div className="text-teal-200 text-xs md:text-sm">Tingkat Lulus</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold mb-1">15+</div>
                <div className="text-teal-200 text-xs md:text-sm">Tahun Pengalaman</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="fixed bottom-2 md:bottom-4 left-2 md:left-4 text-xs text-gray-500 bg-gray-50 bg-opacity-80 px-2 py-1 rounded">
        Copyright © 2025 BimbelKu
      </div>
    </div>
  );
}