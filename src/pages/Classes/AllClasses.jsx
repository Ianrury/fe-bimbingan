// src/pages/Classes/AllClasses.jsx
import { Plus, Search, Filter, Users, ClipboardList, MoreVertical, ChevronRight } from 'lucide-react';

export default function AllClasses() {
  // Mock data
  const classes = [
    {
      id: 1,
      name: 'Matematika - Kelas 12A',
      code: 'MTK12A',
      students: 32,
      assignments: 5,
      color: 'bg-blue-500',
      lastActivity: '2 jam yang lalu'
    },
    {
      id: 2,
      name: 'Fisika - Kelas 12B',
      code: 'FIS12B',
      students: 28,
      assignments: 3,
      color: 'bg-purple-500',
      lastActivity: '5 jam yang lalu'
    },
    {
      id: 3,
      name: 'Kimia - Kelas 11A',
      code: 'KIM11A',
      students: 30,
      assignments: 4,
      color: 'bg-green-500',
      lastActivity: '1 hari yang lalu'
    },
    {
      id: 4,
      name: 'Matematika - Kelas 11B',
      code: 'MTK11B',
      students: 25,
      assignments: 2,
      color: 'bg-orange-500',
      lastActivity: '2 hari yang lalu'
    },
  ];

  return (
    <div className="p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <span>Dashboard</span>
          <ChevronRight className="w-4 h-4" />
          <span>Kelas Saya</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Semua Kelas</span>
        </nav>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kelas Saya</h1>
          <p className="text-sm text-gray-600 mt-1">Kelola dan pantau semua kelas Anda</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-colors">
          <Plus className="w-5 h-5" />
          <span className="font-medium">Buat Kelas</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari kelas..."
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-700 focus:border-transparent outline-none text-sm"
            />
          </div>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          <Filter className="w-4 h-4" />
          <span className="text-sm font-medium">Filter</span>
        </button>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {classes.map((classItem) => (
          <div key={classItem.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden group cursor-pointer">
            {/* Header with color */}
            <div className={`${classItem.color} h-24 relative`}>
              <div className="absolute top-3 right-3">
                <button className="p-1.5 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="mb-3">
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-teal-700 transition-colors">
                  {classItem.name}
                </h3>
                <p className="text-xs text-gray-500">{classItem.code}</p>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 mb-3 pb-3 border-b border-gray-100">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{classItem.students}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">{classItem.assignments}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{classItem.lastActivity}</span>
                <button className="text-sm text-teal-700 hover:text-teal-800 font-medium">
                  Lihat Detail →
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {classes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Belum Ada Kelas</h3>
          <p className="text-sm text-gray-600 mb-6">Mulai dengan membuat kelas pertama Anda</p>
          <button className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-colors">
            Buat Kelas Pertama
          </button>
        </div>
      )}
    </div>
  );
}