/*
 * ADmyBRAND Insights Dashboard - Main Application
 * Copyright (c) 2024 Soumyadip Changder
 * All rights reserved.
 */

'use client'

import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Overview from './components/pages/Overview'
import Analytics from './components/pages/Analytics'
import Campaigns from './components/pages/Campaigns'
import Clients from './components/pages/Clients'
import Reports from './components/pages/Reports'
import Settings from './components/pages/Settings'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('overview')
  const [theme, setTheme] = useState('light')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userAvatar, setUserAvatar] = useState('')

  // Initialize theme and avatar from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    const savedAvatar = localStorage.getItem('userAvatar') || ''

    setTheme(savedTheme)
    setUserAvatar(savedAvatar)

    document.documentElement.setAttribute('data-theme', savedTheme)
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)

    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const updateUserAvatar = (avatarUrl: string) => {
    setUserAvatar(avatarUrl)
    localStorage.setItem('userAvatar', avatarUrl)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'overview':
        return <Overview />
      case 'analytics':
        return <Analytics />
      case 'campaigns':
        return <Campaigns />
      case 'clients':
        return <Clients />
      case 'reports':
        return <Reports />
      case 'settings':
        return <Settings onAvatarUpdate={updateUserAvatar} />
      default:
        return <Overview />
    }
  }

  return (
    <div className="app">
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="main">
        <Header 
          theme={theme}
          toggleTheme={toggleTheme}
          setSidebarOpen={setSidebarOpen}
          currentPage={currentPage}
          userAvatar={userAvatar}
        />

        <div className="flex-1 p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
          {renderCurrentPage()}
        </div>
      </main>
    </div>
  )
}
