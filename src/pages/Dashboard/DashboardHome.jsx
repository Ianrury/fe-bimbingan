// src/pages/Dashboard/DashboardHome.jsx
import { BookOpen, ClipboardList, Users, BarChart3, FileText, ChevronRight } from 'lucide-react';

export default function DashboardHome() {
  // Mock user - nanti diganti dengan Redux
  const user = {
    name: 'Ahmad Fauzi',
    role: 'pengajar'
  };

  const stats = [
    {
      icon: BookOpen,
      label: 'Total Kelas',
      value: '8',
      color: 'bg-teal-100 text-teal-700'
    },
    {
      icon: ClipboardList,
      label: 'Tugas Aktif',
      value: '24',
      color: 'bg-orange-100 text-orange-700'
    },
    {
      icon: Users,
      label: 'Total Siswa',
      value: '156',
      color: 'bg-blue-100 text-blue-700'
    },
    {
      icon: BarChart3,
      label: 'Tingkat Kehadiran',
      value: '94%',
      color: 'bg-green-100 text-green-700'
    }
  ];

  const recentActivities = [
    {
      title: 'Tugas Matematika - Aljabar Linear',
      description: '15 siswa telah mengumpulkan',
      time: '2 jam yang lalu',
      icon: FileText
    },
    {
      title: 'Kelas Fisika - Sesi Bimbingan',
      description: '8 siswa hadir',
      time: '4 jam yang lalu',
      icon: BookOpen
    },
    {
      title: 'Tugas Kimia - Reaksi Redoks',
      description: 'Deadline besok, 5 siswa belum mengumpulkan',
      time: '6 jam yang lalu',
      icon: ClipboardList
    }
  ];

  return (
    <div className="p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <span className="text-gray-900 font-medium">Dashboard</span>
        </nav>
      </div>

      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-teal-700 to-teal-900 rounded-xl p-6 text-white mb-6">
        <h2 className="text-2xl font-bold mb-2">Selamat Datang, {user.name}! 👋</h2>
        <p className="text-teal-100">
          {user.role === 'pengajar' && 'Anda memiliki 12 tugas yang menunggu penilaian.'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-gray-900">{stat.value}</span>
              </div>
              <p className="text-sm font-medium text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Aktivitas Terbaru</h3>
          <button className="text-sm text-teal-700 hover:text-teal-800 font-medium flex items-center gap-1">
            Lihat Semua
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {recentActivities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                  <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal-700" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.description} • {activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}