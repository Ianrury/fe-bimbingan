// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import UserLogin from './components/User/UserLogin';
import UserRegister from './components/User/UserRegister';
import DashboardLayout from './components/Dashboard/DashboardLayout';
import DashboardHome from './pages/Dashboard/DashboardHome';
import AllClasses from './pages/Classes/AllClasses';
// import ArchivedClasses from './pages/Classes/ArchivedClasses';
// import ScheduleCalendar from './pages/Schedule/ScheduleCalendar';
// import ScheduleSessions from './pages/Schedule/ScheduleSessions';
import { ProtectedRoute } from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<UserLogin />} />
        <Route path="/register" element={<UserRegister />} />

        {/* Protected Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard Home */}
          <Route index element={<DashboardHome />} />
          
          {/* Kelas Routes */}
          <Route path="my-classes">
            <Route path="all" element={<AllClasses />} />
            {/* <Route path="active" element={<ActiveClasses />} /> */}
            {/* <Route path="archive" element={<ArchivedClasses />} /> */}
          </Route>

          {/* Schedule Routes */}
          <Route path="schedule">
            {/* <Route path="calendar" element={<ScheduleCalendar />} /> */}
            {/* <Route path="sessions" element={<ScheduleSessions />} /> */}
          </Route>

          {/* Other routes akan ditambahkan disini */}
          {/* 
          <Route path="assignments">
            <Route path="all" element={<AllAssignments />} />
            <Route path="pending" element={<PendingAssignments />} />
            <Route path="graded" element={<GradedAssignments />} />
            <Route path="templates" element={<AssignmentTemplates />} />
          </Route>
          
          <Route path="attendance" element={<Attendance />} />
          <Route path="discussions" element={<Discussions />} />
          
          <Route path="reports">
            <Route path="class-progress" element={<ClassProgress />} />
            <Route path="attendance" element={<AttendanceReport />} />
            <Route path="grades" element={<GradesReport />} />
          </Route>
          */}
        </Route>

        {/* Default Redirect */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        
        {/* 404 */}
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
            <p className="text-gray-600">Halaman tidak ditemukan</p>
          </div>
        </div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;