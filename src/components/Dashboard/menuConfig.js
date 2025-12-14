// src/components/Dashboard/menuConfig.js
import { 
  Home, BookOpen, Calendar, ClipboardList, 
  QrCode, MessageSquare, BarChart3 
} from 'lucide-react';

export const menuConfig = [
  { 
    icon: Home, 
    label: 'Dashboard', 
    path: '/dashboard', 
    badge: null 
  },
  { 
    icon: BookOpen, 
    label: 'Kelas Saya', 
    path: '/my-classes', 
    badge: '4',
    submenu: [
      { label: 'Semua Kelas', path: '/my-classes/all', badge: '4' },
      { label: 'Kelas Aktif', path: '/my-classes/active', badge: '3' },
      { label: 'Arsip', path: '/my-classes/archive', badge: '1' },
    ]
  },
  { 
    icon: Calendar, 
    label: 'Jadwal', 
    path: '/schedule', 
    badge: null,
    submenu: [
      { label: 'Kalender', path: '/schedule/calendar' },
      { label: 'Sesi Bimbingan', path: '/schedule/sessions', badge: '2' },
    ]
  },
  { 
    icon: ClipboardList, 
    label: 'Tugas', 
    path: '/assignments', 
    badge: '12',
    submenu: [
      { label: 'Semua Tugas', path: '/assignments/all', badge: '12' },
      { label: 'Menunggu Penilaian', path: '/assignments/pending', badge: '8' },
      { label: 'Sudah Dinilai', path: '/assignments/graded', badge: '4' },
      { label: 'Template', path: '/assignments/templates' },
    ]
  },
  { 
    icon: QrCode, 
    label: 'Presensi', 
    path: '/attendance', 
    badge: null 
  },
  { 
    icon: MessageSquare, 
    label: 'Diskusi', 
    path: '/discussions', 
    badge: '8' 
  },
  { 
    icon: BarChart3, 
    label: 'Laporan', 
    path: '/reports', 
    badge: null,
    submenu: [
      { label: 'Progress Kelas', path: '/reports/class-progress' },
      { label: 'Kehadiran', path: '/reports/attendance' },
      { label: 'Nilai', path: '/reports/grades' },
    ]
  },
];

// Contoh cara menambahkan menu baru:
// 1. Import icon dari lucide-react
// 2. Tambahkan object baru ke array menuConfig
// 3. Format:
/*
{
  icon: IconName,
  label: 'Label Menu',
  path: '/path',
  badge: '5', // optional
  submenu: [ // optional
    { label: 'Submenu 1', path: '/path/sub1', badge: '2' },
    { label: 'Submenu 2', path: '/path/sub2' },
  ]
}
*/