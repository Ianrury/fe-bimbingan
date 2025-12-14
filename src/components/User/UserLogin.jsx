import { useState } from 'react';
import { Eye, EyeOff, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export default function UserLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Your login logic here
    console.log({ username, password, rememberMe });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Logo - Fixed Top Left */}
      <div className="absolute top-8 left-8 flex items-center gap-2 z-10">
        <div className="w-10 h-10 bg-teal-700 rounded-lg flex items-center justify-center">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">BimbelKu</h1>
          <p className="text-xs text-teal-700">Bimbel #1 Terpercaya</p>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Left Side - Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 pt-24 lg:pt-8">
          <div className="w-full max-w-md">
            {/* Welcome Text */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Selamat Datang</h2>
              <p className="text-gray-600">Masukkan email dan password untuk mengakses akun Anda.</p>
            </div>

            {/* Login Form */}
            <div className="space-y-5">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="siswa@bimbelku.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition"
                />
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password Anda"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none transition pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-teal-700 border-gray-300 rounded focus:ring-teal-700"
                  />
                  <span className="text-sm text-gray-700">Ingat Saya</span>
                </label>
                <button className="text-sm text-teal-700 hover:text-teal-800 font-medium">
                  Lupa Password?
                </button>
              </div>

              {/* Login Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-3 rounded-lg transition duration-200"
              >
                Masuk
              </button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-gray-50 text-gray-500">Atau Masuk Dengan</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="text-sm font-medium text-gray-700">Google</span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                  <span className="text-sm font-medium text-gray-700">Facebook</span>
                </button>
              </div>

              {/* Register Link */}
              <p className="text-center text-sm text-gray-600 mt-6">
                Belum Punya Akun?{' '}
                <Link to="/register" className="text-teal-700 hover:text-teal-800 font-medium">
                <button className="text-teal-700 hover:text-teal-800 font-medium">
                  Daftar Sekarang
                </button>
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Info Panel */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-700 to-teal-900 p-12 items-center justify-center rounded-xl m-2">
          <div className="max-w-lg text-white">
            <h2 className="text-4xl font-bold mb-6">
              Bimbingan Belajar Terpercaya dengan Metode Efektif
            </h2>
            <p className="text-lg text-teal-100 mb-8">
              Bimbingan belajar terpercaya dengan metode pembelajaran efektif, mentor berpengalaman, 
              dan track record terbukti mengantarkan ribuan siswa mencapai impian mereka.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div>
                <div className="text-3xl font-bold mb-1">10K+</div>
                <div className="text-teal-200 text-sm">Siswa Lulus</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">95%</div>
                <div className="text-teal-200 text-sm">Tingkat Lulus</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">15+</div>
                <div className="text-teal-200 text-sm">Tahun Pengalaman</div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="mt-12 p-6 bg-white bg-opacity-10 backdrop-blur-sm rounded-xl border border-white border-opacity-20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-400 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                  ⭐
                </div>
                <div>
                  <div className="font-semibold text-base">4.9/5.0 dari 1000+</div>
                  <div className="flex gap-1 mt-1">
                    <div className="h-2 w-16 bg-cyan-400 rounded-full"></div>
                    <div className="h-2 w-4 bg-cyan-300 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-500">
        Copyright © 2025 BimbelKu
      </div>
    </div>
  );
}