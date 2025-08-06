/*
 * Sidebar Navigation Component
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

interface SidebarProps {
  currentPage: string
  setCurrentPage: (page: string) => void
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export default function Sidebar({ currentPage, setCurrentPage, sidebarOpen, setSidebarOpen }: SidebarProps) {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: 'fas fa-home' },
    { id: 'analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
    { id: 'campaigns', label: 'Campaigns', icon: 'fas fa-bullhorn' },
    { id: 'clients', label: 'Clients', icon: 'fas fa-users' },
    { id: 'reports', label: 'Reports', icon: 'fas fa-file-alt' },
    { id: 'settings', label: 'Settings', icon: 'fas fa-cog' },
  ]

  return (
    <aside className={`sidebar ${sidebarOpen ? 'active' : ''}`}>
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <i className="fas fa-chart-line"></i>
          <span>ADmyBRAND</span>
        </div>
        <button 
          className="sidebar__close lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <i className="fas fa-times"></i>
        </button>
      </div>

      <nav className="sidebar__nav">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setCurrentPage(item.id)
              setSidebarOpen(false)
            }}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  )
}
