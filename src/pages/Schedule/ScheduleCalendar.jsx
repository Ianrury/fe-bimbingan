// src/pages/Schedule/ScheduleCalendar.jsx
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, Users } from 'lucide-react';

export default function ScheduleCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Mock schedule data
  const schedules = [
    {
      id: 1,
      title: 'Matematika - Kelas 12A',
      time: '08:00 - 09:30',
      students: 32,
      type: 'kelas',
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Sesi Bimbingan - Aljabar',
      time: '10:00 - 11:00',
      students: 5,
      type: 'bimbingan',
      color: 'bg-purple-500'
    },
    {
      id: 3,
      title: 'Fisika - Kelas 12B',
      time: '13:00 - 14:30',
      students: 28,
      type: 'kelas',
      color: 'bg-green-500'
    },
  ];

  const upcomingSessions = [
    {
      id: 1,
      title: 'Sesi Bimbingan - Trigonometri',
      date: 'Besok, 15 Des 2025',
      time: '14:00 - 15:00',
      students: 3,
      type: 'bimbingan'
    },
    {
      id: 2,
      title: 'Konsultasi Tugas Akhir',
      date: '16 Des 2025',
      time: '10:00 - 11:00',
      students: 8,
      type: 'konsultasi'
    },
  ];

  // Calendar helpers
  const monthNames = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    
    const days = [];
    
    // Add empty cells for days before first day of month
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const days = getDaysInMonth(currentDate);

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  return (
    <div className="p-4 md:p-6">
      {/* Breadcrumb */}
      <div className="mb-6">
        <nav className="flex items-center gap-2 text-sm text-gray-600">
          <span>Dashboard</span>
          <span>/</span>
          <span>Jadwal</span>
          <span>/</span>
          <span className="text-gray-900 font-medium">Kalender</span>
        </nav>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Jadwal Kalender</h1>
          <p className="text-sm text-gray-600 mt-1">Kelola jadwal kelas dan sesi bimbingan Anda</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-teal-700 hover:bg-teal-800 text-white rounded-lg transition-colors">
          <Plus className="w-5 h-5" />
          <span className="font-medium">Tambah Jadwal</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={previousMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={nextMonth}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Day Labels */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((day) => (
              <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, index) => (
              <button
                key={index}
                className={`aspect-square p-2 rounded-lg text-sm font-medium transition-colors ${
                  day === null 
                    ? 'invisible' 
                    : isToday(day)
                    ? 'bg-teal-700 text-white'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Today's Schedule */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Jadwal Hari Ini</h3>
            <div className="space-y-3">
              {schedules.map((schedule) => (
                <div key={schedule.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className={`w-1 h-full ${schedule.color} rounded-full`}></div>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{schedule.title}</h4>
                    <div className="flex items-center gap-4 mt-1">
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {schedule.time}
                      </span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {schedule.students} siswa
                      </span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    schedule.type === 'kelas' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-purple-100 text-purple-700'
                  }`}>
                    {schedule.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Sessions Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistik</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Jadwal Minggu Ini</span>
                <span className="text-lg font-bold text-gray-900">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Sesi Bimbingan</span>
                <span className="text-lg font-bold text-teal-700">5</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Jam</span>
                <span className="text-lg font-bold text-gray-900">18h</span>
              </div>
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Sesi Mendatang</h3>
              <button className="text-sm text-teal-700 hover:text-teal-800 font-medium">
                Lihat Semua
              </button>
            </div>
            <div className="space-y-3">
              {upcomingSessions.map((session) => (
                <div key={session.id} className="p-3 border border-gray-200 rounded-lg hover:border-teal-300 transition-colors cursor-pointer">
                  <h4 className="font-medium text-gray-900 text-sm mb-2">{session.title}</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <CalendarIcon className="w-3 h-3" />
                      {session.date}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      {session.time}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Users className="w-3 h-3" />
                      {session.students} siswa terdaftar
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}