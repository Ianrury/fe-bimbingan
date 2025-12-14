// src/components/Dashboard/Sidebar.jsx
import { useState } from 'react';
import { 
  BookOpen, LogOut, ChevronDown, Home, Calendar, 
  ClipboardList, QrCode, MessageSquare, BarChart3
} from 'lucide-react';
import { menuConfig } from './menuConfig';

export default function Sidebar({ sidebarOpen }) {
  const [activeMenu, setActiveMenu] = useState('/dashboard');
  const [expandedMenus, setExpandedMenus] = useState([]);

  // Mock user - nanti diganti dengan Redux
  const user = {
    name: 'Ahmad Fauzi',
    email: 'ahmad@bimbelku.com',
    role: 'pengajar',
    avatar: 'AF',
  };

  const toggleSubmenu = (path) => {
    if (expandedMenus.includes(path)) {
      setExpandedMenus(expandedMenus.filter(p => p !== path));
    } else {
      setExpandedMenus([...expandedMenus, path]);
    }
  };

  const handleMenuClick = (path, hasSubmenu) => {
    setActiveMenu(path);
    if (hasSubmenu) {
      toggleSubmenu(path);
    }
    // Navigate ke path - nanti pakai react-router
    console.log('Navigate to:', path);
  };

  const isActive = (path) => {
    return activeMenu === path || activeMenu.startsWith(path + '/');
  };

  const isExpanded = (path) => {
    return expandedMenus.includes(path);
  };

  const roleBadge = {
    pengajar: { label: 'Pengajar', color: 'bg-teal-100 text-teal-700' }
  };

  return (
    <aside className={`${sidebarOpen ? 'w-64' : 'w-0 lg:w-20'} transition-all duration-300 bg-white border-r border-gray-200 flex flex-col overflow-hidden`}>
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {sidebarOpen && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-gray-900">BimbelKu</h1>
              <p className="text-xs text-teal-700">Dashboard</p>
            </div>
          </div>
        )}
        {!sidebarOpen && (
          <div className="w-8 h-8 bg-teal-700 rounded-lg flex items-center justify-center mx-auto">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      {/* User Info */}
      {sidebarOpen && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
              <span className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${roleBadge[user.role].color}`}>
                {roleBadge[user.role].label}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-1">
          {menuConfig.map((item, index) => {
            const Icon = item.icon;
            return (
              <li key={index}>
                {/* Main Menu */}
                <div className="relative">
                  <button 
                    onClick={() => handleMenuClick(item.path, !!item.submenu)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                      isActive(item.path) 
                        ? 'bg-teal-50 text-teal-700' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && (
                      <>
                        <span className="text-sm font-medium flex-1 text-left">{item.label}</span>
                        {item.badge && !item.submenu && (
                          <span className="bg-teal-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                        {item.submenu && (
                          <ChevronDown className={`w-4 h-4 transition-transform ${
                            isExpanded(item.path) ? 'rotate-180' : ''
                          }`} />
                        )}
                      </>
                    )}
                  </button>
                  
                  {/* Active Indicator */}
                  {isActive(item.path) && (
                    <div className="absolute left-0 top-0 w-1 h-full bg-teal-700 rounded-r"></div>
                  )}
                </div>

                {/* Submenu */}
                {item.submenu && sidebarOpen && isExpanded(item.path) && (
                  <ul className="ml-4 mt-1 space-y-1 border-l-2 border-gray-200 pl-4">
                    {item.submenu.map((subitem, subindex) => (
                      <li key={subindex}>
                        <button
                          onClick={() => handleMenuClick(subitem.path, false)}
                          className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                            activeMenu === subitem.path
                              ? 'bg-teal-50 text-teal-700 font-medium'
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                          }`}
                        >
                          <span className="flex-1 text-left">{subitem.label}</span>
                          {subitem.badge && (
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              activeMenu === subitem.path 
                                ? 'bg-teal-600 text-white' 
                                : 'bg-gray-200 text-gray-700'
                            }`}>
                              {subitem.badge}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      {sidebarOpen && (
        <div className="p-4 border-t border-gray-200">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Keluar</span>
          </button>
        </div>
      )}
    </aside>
  );
}