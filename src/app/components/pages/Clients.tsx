/*
 * Clients Page - Complete Client Management System with WORKING buttons
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useState } from 'react'

const CLIENTS_DATA = [
  {
    id: 1,
    name: 'TechCorp Solutions',
    email: 'contact@techcorp.com',
    phone: '+1 (555) 123-4567',
    company: 'TechCorp Solutions Inc.',
    industry: 'Technology',
    website: 'https://techcorp.com',
    revenue: 485000,
    campaigns: 12,
    conversion_rate: 6.8,
    satisfaction: 9.2,
    status: 'Active',
    joined_date: '2023-03-15',
    last_activity: '2024-01-15',
    location: 'San Francisco, CA',
    contract_value: 750000,
    contract_end: '2024-12-31'
  },
  {
    id: 2,
    name: 'Fashion Forward',
    email: 'hello@fashionforward.com',
    phone: '+1 (555) 987-6543',
    company: 'Fashion Forward LLC',
    industry: 'Fashion',
    website: 'https://fashionforward.com',
    revenue: 392000,
    campaigns: 8,
    conversion_rate: 4.3,
    satisfaction: 8.7,
    status: 'Active',
    joined_date: '2023-06-20',
    last_activity: '2024-01-10',
    location: 'New York, NY',
    contract_value: 480000,
    contract_end: '2024-10-15'
  },
  {
    id: 3,
    name: 'FoodieDelight',
    email: 'info@foodiedelight.com',
    phone: '+1 (555) 456-7890',
    company: 'FoodieDelight Corp',
    industry: 'Food & Beverage',
    website: 'https://foodiedelight.com',
    revenue: 328000,
    campaigns: 15,
    conversion_rate: 7.2,
    satisfaction: 9.5,
    status: 'Active',
    joined_date: '2023-01-10',
    last_activity: '2024-01-12',
    location: 'Chicago, IL',
    contract_value: 620000,
    contract_end: '2024-11-30'
  },
  {
    id: 4,
    name: 'HealthWise',
    email: 'support@healthwise.com',
    phone: '+1 (555) 321-0987',
    company: 'HealthWise Medical',
    industry: 'Healthcare',
    website: 'https://healthwise.com',
    revenue: 267000,
    campaigns: 6,
    conversion_rate: 5.1,
    satisfaction: 8.9,
    status: 'Active',
    joined_date: '2023-08-05',
    last_activity: '2024-01-08',
    location: 'Boston, MA',
    contract_value: 390000,
    contract_end: '2024-08-05'
  },
  {
    id: 5,
    name: 'EcoGreen Products',
    email: 'contact@ecogreen.com',
    phone: '+1 (555) 654-3210',
    company: 'EcoGreen Products Ltd.',
    industry: 'Environment',
    website: 'https://ecogreen.com',
    revenue: 234000,
    campaigns: 9,
    conversion_rate: 5.8,
    satisfaction: 9.1,
    status: 'Active',
    joined_date: '2023-04-12',
    last_activity: '2024-01-05',
    location: 'Seattle, WA',
    contract_value: 425000,
    contract_end: '2024-04-12'
  },
  {
    id: 6,
    name: 'SportsTech Inc',
    email: 'info@sportstech.com',
    phone: '+1 (555) 789-0123',
    company: 'SportsTech Inc.',
    industry: 'Sports',
    website: 'https://sportstech.com',
    revenue: 189000,
    campaigns: 7,
    conversion_rate: 5.4,
    satisfaction: 8.8,
    status: 'Active',
    joined_date: '2023-09-18',
    last_activity: '2024-01-03',
    location: 'Miami, FL',
    contract_value: 310000,
    contract_end: '2024-09-18'
  }
]

export default function Clients() {
  const [clients, setClients] = useState(CLIENTS_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [industryFilter, setIndustryFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [selectedClient, setSelectedClient] = useState<typeof CLIENTS_DATA[0] | null>(null)
  const [sortConfig, setSortConfig] = useState<{key: string | null, direction: 'asc' | 'desc'}>({ key: null, direction: 'asc' })
  const [showAddClientModal, setShowAddClientModal] = useState(false)
  const [newClient, setNewClient] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: 'Technology',
    website: '',
    location: ''
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const getStatusColor = (status: string) => {
    return status === 'Active' 
      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }

  const getIndustryIcon = (industry: string) => {
    const icons: { [key: string]: string } = {
      'Technology': 'fas fa-laptop-code',
      'Fashion': 'fas fa-tshirt',
      'Food & Beverage': 'fas fa-utensils',
      'Healthcare': 'fas fa-heartbeat',
      'Environment': 'fas fa-leaf',
      'Sports': 'fas fa-running'
    }
    return icons[industry] || 'fas fa-building'
  }

  const getSatisfactionColor = (satisfaction: number) => {
    if (satisfaction >= 9) return 'text-green-600 dark:text-green-400'
    if (satisfaction >= 7) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  // FIXED: Create unique arrays without using Set spread
  const uniqueIndustries = clients.reduce((acc: string[], client) => {
    if (!acc.includes(client.industry)) {
      acc.push(client.industry)
    }
    return acc
  }, [])
  const industries = ['All', ...uniqueIndustries]

  const filteredClients = clients
    .filter(client => {
      const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           client.company.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesIndustry = industryFilter === 'All' || client.industry === industryFilter
      const matchesStatus = statusFilter === 'All' || client.status === statusFilter
      return matchesSearch && matchesIndustry && matchesStatus
    })
    .sort((a, b) => {
      if (!sortConfig.key) return 0
      const direction = sortConfig.direction === 'asc' ? 1 : -1
      const aValue = (a as any)[sortConfig.key]
      const bValue = (b as any)[sortConfig.key]
      return aValue > bValue ? direction : -direction
    })

  const handleSort = (key: string) => {
    setSortConfig({
      key,
      direction: sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc'
    })
  }

  // WORKING Export functionality
  const handleExport = () => {
    const headers = ['Name', 'Email', 'Phone', 'Company', 'Industry', 'Location', 'Revenue', 'Campaigns', 'Satisfaction', 'Status']
    const csvContent = [
      '# ADmyBRAND Clients Export',
      '# Generated by: Soumyadip Changder',
      '# Copyright (c) 2024 All rights reserved',
      '# Email: soumyadipchangder22@gmail.com',
      '# Phone: +91 79086 81475',
      '# Date: ' + new Date().toISOString(),
      '',
      headers.join(','),
      ...filteredClients.map(client => [
        `"${client.name}"`,
        `"${client.email}"`,
        `"${client.phone}"`,
        `"${client.company}"`,
        client.industry,
        `"${client.location}"`,
        client.revenue,
        client.campaigns,
        client.satisfaction,
        client.status
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `clients-export-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // WORKING Add Client functionality
  const handleAddClient = () => {
    setShowAddClientModal(true)
  }

  const handleCreateClient = () => {
    if (!newClient.name || !newClient.email || !newClient.company) {
      alert('Please fill in all required fields.')
      return
    }

    const client = {
      id: Math.max(...clients.map(c => c.id)) + 1,
      name: newClient.name,
      email: newClient.email,
      phone: newClient.phone,
      company: newClient.company,
      industry: newClient.industry,
      website: newClient.website,
      revenue: 0,
      campaigns: 0,
      conversion_rate: 0,
      satisfaction: 8.0,
      status: 'Active' as const,
      joined_date: new Date().toISOString().split('T')[0],
      last_activity: new Date().toISOString().split('T')[0],
      location: newClient.location,
      contract_value: 0,
      contract_end: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }

    setClients(prev => [...prev, client])
    setNewClient({
      name: '',
      email: '',
      phone: '',
      company: '',
      industry: 'Technology',
      website: '',
      location: ''
    })
    setShowAddClientModal(false)
    alert('Client added successfully!')
  }

  return (
    <div className="space-y-6">
      {/* Client Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Client Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage your client relationships and track performance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded text-sm transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow' 
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <i className="fas fa-th mr-1"></i>
              Grid
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded text-sm transition-colors ${
                viewMode === 'table' 
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow' 
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <i className="fas fa-list mr-1"></i>
              Table
            </button>
          </div>
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-download mr-2"></i>
            Export
          </button>
          <button 
            onClick={handleAddClient}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-plus mr-2"></i>
            Add Client
          </button>
        </div>
      </div>

      {/* Client Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Clients</h3>
            <i className="fas fa-users text-blue-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {clients.length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Clients</h3>
            <i className="fas fa-user-check text-green-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {clients.filter(c => c.status === 'Active').length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</h3>
            <i className="fas fa-dollar-sign text-yellow-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(clients.reduce((sum, c) => sum + c.revenue, 0))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Contract Value</h3>
            <i className="fas fa-handshake text-purple-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(clients.reduce((sum, c) => sum + c.contract_value, 0))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Satisfaction</h3>
            <i className="fas fa-star text-orange-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {(clients.reduce((sum, c) => sum + c.satisfaction, 0) / clients.length).toFixed(1)}/10
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Industries</h3>
            <i className="fas fa-industry text-indigo-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {uniqueIndustries.length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Client Directory</h3>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            >
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry === 'All' ? 'All Industries' : industry}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                placeholder="Search clients..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Client Content */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClients.map((client) => (
            <div key={client.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <i className={`${getIndustryIcon(client.industry)} text-blue-600 dark:text-blue-400 text-lg`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{client.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{client.industry}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(client.status)}`}>
                  {client.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-building w-4"></i>
                  {client.company}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-envelope w-4"></i>
                  {client.email}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-phone w-4"></i>
                  {client.phone}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <i className="fas fa-map-marker-alt w-4"></i>
                  {client.location}
                </div>

                <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Revenue:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">{formatCurrency(client.revenue)}</div>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Campaigns:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">{client.campaigns}</div>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Conv. Rate:</span>
                      <div className="font-semibold text-gray-900 dark:text-white">{client.conversion_rate}%</div>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Satisfaction:</span>
                      <div className={`font-semibold ${getSatisfactionColor(client.satisfaction)}`}>
                        {client.satisfaction}/10
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Joined: {new Date(client.joined_date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setSelectedClient(client)}
                    className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    <i className="fas fa-eye"></i>
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="p-2 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300">
                    <i className="fas fa-envelope"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Table view implementation
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                    onClick={() => handleSort('name')}
                  >
                    Client <i className="fas fa-sort ml-1"></i>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                    onClick={() => handleSort('industry')}
                  >
                    Industry <i className="fas fa-sort ml-1"></i>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                    onClick={() => handleSort('revenue')}
                  >
                    Revenue <i className="fas fa-sort ml-1"></i>
                  </th>
                  <th 
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                    onClick={() => handleSort('satisfaction')}
                  >
                    Satisfaction <i className="fas fa-sort ml-1"></i>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                          <i className={`${getIndustryIcon(client.industry)} text-blue-600 dark:text-blue-400`}></i>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{client.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{client.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {client.industry}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                      {formatCurrency(client.revenue)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full" 
                            style={{ width: `${(client.satisfaction / 10) * 100}%` }}
                          ></div>
                        </div>
                        <span className={`text-sm font-medium ${getSatisfactionColor(client.satisfaction)}`}>
                          {client.satisfaction}/10
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(client.status)}`}>
                        {client.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setSelectedClient(client)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <i className="fas fa-eye"></i>
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                          <i className="fas fa-envelope"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Client Modal */}
      {showAddClientModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Add New Client</h3>
                <button 
                  onClick={() => setShowAddClientModal(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={newClient.name}
                    onChange={(e) => setNewClient(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter contact name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={newClient.email}
                    onChange={(e) => setNewClient(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={newClient.phone}
                    onChange={(e) => setNewClient(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company *
                  </label>
                  <input
                    type="text"
                    value={newClient.company}
                    onChange={(e) => setNewClient(prev => ({ ...prev, company: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter company name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Industry
                  </label>
                  <select
                    value={newClient.industry}
                    onChange={(e) => setNewClient(prev => ({ ...prev, industry: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Technology">Technology</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Environment">Environment</option>
                    <option value="Sports">Sports</option>
                    <option value="Finance">Finance</option>
                    <option value="Education">Education</option>
                    <option value="Real Estate">Real Estate</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={newClient.website}
                    onChange={(e) => setNewClient(prev => ({ ...prev, website: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="https://example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={newClient.location}
                  onChange={(e) => setNewClient(prev => ({ ...prev, location: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="City, State/Country"
                />
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={() => setShowAddClientModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateClient}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Client
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selectedClient.name}</h3>
                <button 
                  onClick={() => setSelectedClient(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Company:</strong> {selectedClient.company}</div>
                    <div><strong>Email:</strong> {selectedClient.email}</div>
                    <div><strong>Phone:</strong> {selectedClient.phone}</div>
                    <div><strong>Website:</strong> {selectedClient.website}</div>
                    <div><strong>Location:</strong> {selectedClient.location}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Performance Metrics</h4>
                  <div className="space-y-2 text-sm">
                    <div><strong>Revenue:</strong> {formatCurrency(selectedClient.revenue)}</div>
                    <div><strong>Contract Value:</strong> {formatCurrency(selectedClient.contract_value)}</div>
                    <div><strong>Campaigns:</strong> {selectedClient.campaigns}</div>
                    <div><strong>Conversion Rate:</strong> {selectedClient.conversion_rate}%</div>
                    <div><strong>Satisfaction:</strong> {selectedClient.satisfaction}/10</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
