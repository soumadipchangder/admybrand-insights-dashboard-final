/*
 * Header Component - ADmyBRAND Insights Dashboard
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

interface HeaderProps {
  theme: string
  toggleTheme: () => void
  setSidebarOpen: (open: boolean) => void
  currentPage: string
  userAvatar?: string
}

export default function Header({ theme, toggleTheme, setSidebarOpen, currentPage, userAvatar }: HeaderProps) {
  const getPageTitle = () => {
    switch (currentPage) {
      case 'overview':
        return 'Dashboard Overview'
      case 'analytics':
        return 'Analytics'
      case 'campaigns':
        return 'Campaigns'
      case 'clients':
        return 'Clients'
      case 'reports':
        return 'Reports'
      case 'settings':
        return 'Settings'
      default:
        return 'Dashboard'
    }
  }

  return (
    <header className="header">
      <div className="flex items-center gap-4">
        <button 
          className="lg:hidden p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white"
          onClick={() => setSidebarOpen(true)}
        >
          <i className="fas fa-bars"></i>
        </button>
        <h1 className="text-xl font-semibold text-gray-900 dark:text-white">{getPageTitle()}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <i className={`fas fa-${theme === 'light' ? 'moon' : 'sun'}`}></i>
        </button>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold overflow-hidden">
            {userAvatar ? (
              <img 
                src={userAvatar} 
                alt="User Avatar" 
                className="w-full h-full object-cover"
              />
            ) : (
              'SC'
            )}
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-medium text-gray-900 dark:text-white">Soumyadip Changder</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Full Stack Developer</div>
          </div>
        </div>
      </div>
    </header>
  )
}
