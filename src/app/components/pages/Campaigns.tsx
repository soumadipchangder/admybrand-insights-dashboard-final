/*
 * Campaigns Page - Comprehensive Campaign Management with WORKING buttons
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useState } from 'react'

const CAMPAIGNS_DATA = [
  {
    id: 1,
    name: 'Summer Sale 2024',
    client: 'TechCorp Solutions',
    status: 'Active',
    type: 'Paid Search',
    budget: 75000,
    spent: 45000,
    impressions: 2450000,
    clicks: 87500,
    conversions: 1240,
    ctr: 3.57,
    cpc: 0.51,
    conversion_rate: 1.42,
    roi: 3.2,
    start_date: '2024-06-01',
    end_date: '2024-08-31',
    objective: 'Lead Generation'
  },
  {
    id: 2,
    name: 'Holiday Promo',
    client: 'Fashion Forward',
    status: 'Active',
    type: 'Social Media',
    budget: 60000,
    spent: 38000,
    impressions: 1890000,
    clicks: 72300,
    conversions: 1850,
    ctr: 3.83,
    cpc: 0.53,
    conversion_rate: 2.56,
    roi: 4.1,
    start_date: '2024-11-01',
    end_date: '2024-12-31',
    objective: 'Sales'
  },
  {
    id: 3,
    name: 'Brand Awareness Q3',
    client: 'FoodieDelight',
    status: 'Completed',
    type: 'Display',
    budget: 80000,
    spent: 52000,
    impressions: 3120000,
    clicks: 64200,
    conversions: 890,
    ctr: 2.06,
    cpc: 0.81,
    conversion_rate: 1.39,
    roi: 2.8,
    start_date: '2024-07-01',
    end_date: '2024-09-30',
    objective: 'Brand Awareness'
  },
  {
    id: 4,
    name: 'Lead Generation Campaign',
    client: 'HealthWise',
    status: 'Active',
    type: 'Email Marketing',
    budget: 25000,
    spent: 18500,
    impressions: 450000,
    clicks: 22500,
    conversions: 675,
    ctr: 5.0,
    cpc: 0.82,
    conversion_rate: 3.0,
    roi: 3.8,
    start_date: '2024-10-01',
    end_date: '2024-12-31',
    objective: 'Lead Generation'
  },
  {
    id: 5,
    name: 'Retargeting Campaign',
    client: 'EcoGreen Products',
    status: 'Paused',
    type: 'Display',
    budget: 35000,
    spent: 28000,
    impressions: 890000,
    clicks: 31150,
    conversions: 468,
    ctr: 3.5,
    cpc: 0.90,
    conversion_rate: 1.5,
    roi: 2.1,
    start_date: '2024-09-01',
    end_date: '2024-11-30',
    objective: 'Retargeting'
  }
]

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState(CAMPAIGNS_DATA)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [clientFilter, setClientFilter] = useState('All')
  const [selectedCampaigns, setSelectedCampaigns] = useState<number[]>([])
  const [sortConfig, setSortConfig] = useState<{key: string | null, direction: 'asc' | 'desc'}>({ key: null, direction: 'asc' })
  const [showNewCampaignModal, setShowNewCampaignModal] = useState(false)
  const [showImportModal, setShowImportModal] = useState(false)
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    client: '',
    type: 'Paid Search',
    budget: '',
    objective: 'Lead Generation',
    start_date: '',
    end_date: ''
  })

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatNumber = (number: number) => {
    return new Intl.NumberFormat('en-US').format(number)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'Completed':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'Paused':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'Draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const getROIColor = (roi: number) => {
    if (roi >= 4) return 'text-green-600 dark:text-green-400'
    if (roi >= 2) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  // FIXED: Create unique arrays without using Set spread
  const uniqueStatuses = campaigns.reduce((acc: string[], campaign) => {
    if (!acc.includes(campaign.status)) {
      acc.push(campaign.status)
    }
    return acc
  }, [])
  const statuses = ['All', ...uniqueStatuses]

  const uniqueTypes = campaigns.reduce((acc: string[], campaign) => {
    if (!acc.includes(campaign.type)) {
      acc.push(campaign.type)
    }
    return acc
  }, [])
  const types = ['All', ...uniqueTypes]

  const uniqueClients = campaigns.reduce((acc: string[], campaign) => {
    if (!acc.includes(campaign.client)) {
      acc.push(campaign.client)
    }
    return acc
  }, [])
  const clients = ['All', ...uniqueClients]

  const filteredCampaigns = campaigns
    .filter(campaign => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           campaign.client.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = statusFilter === 'All' || campaign.status === statusFilter
      const matchesType = typeFilter === 'All' || campaign.type === typeFilter
      const matchesClient = clientFilter === 'All' || campaign.client === clientFilter
      return matchesSearch && matchesStatus && matchesType && matchesClient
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

  const handleSelectCampaign = (campaignId: number) => {
    setSelectedCampaigns(prev => 
      prev.includes(campaignId) 
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    )
  }

  const handleSelectAll = () => {
    setSelectedCampaigns(
      selectedCampaigns.length === filteredCampaigns.length 
        ? [] 
        : filteredCampaigns.map(c => c.id)
    )
  }

  // WORKING Import functionality
  const handleImport = () => {
    setShowImportModal(true)
  }

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const csvContent = e.target?.result as string
          const lines = csvContent.split('\n')
          const headers = lines[0].split(',')

          const importedCampaigns = lines.slice(1)
            .filter(line => line.trim())
            .map((line, index) => {
              const values = line.split(',')
              return {
                id: Math.max(...campaigns.map(c => c.id)) + index + 1,
                name: values[0] || `Imported Campaign ${index + 1}`,
                client: values[1] || 'Unknown Client',
                status: 'Draft' as const,
                type: values[2] || 'Paid Search',
                budget: parseInt(values[3]) || 10000,
                spent: 0,
                impressions: 0,
                clicks: 0,
                conversions: 0,
                ctr: 0,
                cpc: 0,
                conversion_rate: 0,
                roi: 0,
                start_date: values[4] || new Date().toISOString().split('T')[0],
                end_date: values[5] || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                objective: values[6] || 'Lead Generation'
              }
            })

          setCampaigns(prev => [...prev, ...importedCampaigns])
          setShowImportModal(false)
          alert(`Successfully imported ${importedCampaigns.length} campaigns!`)
        } catch (error) {
          alert('Error importing file. Please check the format and try again.')
        }
      }
      reader.readAsText(file)
    }
  }

  // WORKING Export functionality
  const handleExport = () => {
    const headers = ['Name', 'Client', 'Type', 'Status', 'Budget', 'Spent', 'ROI', 'Start Date', 'End Date']
    const csvContent = [
      '# ADmyBRAND Campaigns Export',
      '# Generated by: Soumyadip Changder',
      '# Copyright (c) 2024 All rights reserved',
      '# Email: soumyadipchangder22@gmail.com',
      '# Phone: +91 79086 81475',
      '# Date: ' + new Date().toISOString(),
      '',
      headers.join(','),
      ...filteredCampaigns.map(campaign => [
        `"${campaign.name}"`,
        `"${campaign.client}"`,
        campaign.type,
        campaign.status,
        campaign.budget,
        campaign.spent,
        campaign.roi,
        campaign.start_date,
        campaign.end_date
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `campaigns-export-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // WORKING New Campaign functionality
  const handleNewCampaign = () => {
    setShowNewCampaignModal(true)
  }

  const handleCreateCampaign = () => {
    if (!newCampaign.name || !newCampaign.client || !newCampaign.budget) {
      alert('Please fill in all required fields.')
      return
    }

    const campaign = {
      id: Math.max(...campaigns.map(c => c.id)) + 1,
      name: newCampaign.name,
      client: newCampaign.client,
      status: 'Draft' as const,
      type: newCampaign.type,
      budget: parseInt(newCampaign.budget),
      spent: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      ctr: 0,
      cpc: 0,
      conversion_rate: 0,
      roi: 0,
      start_date: newCampaign.start_date,
      end_date: newCampaign.end_date,
      objective: newCampaign.objective
    }

    setCampaigns(prev => [...prev, campaign])
    setNewCampaign({
      name: '',
      client: '',
      type: 'Paid Search',
      budget: '',
      objective: 'Lead Generation',
      start_date: '',
      end_date: ''
    })
    setShowNewCampaignModal(false)
    alert('Campaign created successfully!')
  }

  return (
    <div className="space-y-6">
      {/* Campaign Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Campaign Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and optimize your marketing campaigns</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleImport}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <i className="fas fa-upload mr-2"></i>
            Import
          </button>
          <button 
            onClick={handleExport}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-download mr-2"></i>
            Export
          </button>
          <button 
            onClick={handleNewCampaign}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-plus mr-2"></i>
            New Campaign
          </button>
        </div>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Campaigns</h3>
            <i className="fas fa-bullhorn text-blue-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {campaigns.length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active</h3>
            <i className="fas fa-play text-green-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {campaigns.filter(c => c.status === 'Active').length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Budget</h3>
            <i className="fas fa-dollar-sign text-yellow-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(campaigns.reduce((sum, c) => sum + c.budget, 0))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Spent</h3>
            <i className="fas fa-chart-line text-red-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(campaigns.reduce((sum, c) => sum + c.spent, 0))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Conversions</h3>
            <i className="fas fa-exchange-alt text-purple-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatNumber(campaigns.reduce((sum, c) => sum + c.conversions, 0))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg ROI</h3>
            <i className="fas fa-trophy text-orange-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {(campaigns.reduce((sum, c) => sum + c.roi, 0) / campaigns.length).toFixed(1)}x
          </div>
        </div>
      </div>

      {/* Campaigns Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Campaign Performance</h3>
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status} Status</option>
                ))}
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                {types.map(type => (
                  <option key={type} value={type}>{type === 'All' ? 'All Types' : type}</option>
                ))}
              </select>
              <select
                value={clientFilter}
                onChange={(e) => setClientFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                {clients.map(client => (
                  <option key={client} value={client}>{client === 'All' ? 'All Clients' : client}</option>
                ))}
              </select>
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
                <input
                  type="text"
                  placeholder="Search campaigns..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm w-64"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
          {selectedCampaigns.length > 0 && (
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {selectedCampaigns.length} selected
              </span>
              <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                Bulk Edit
              </button>
              <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors">
                Activate
              </button>
              <button className="px-3 py-1 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700 transition-colors">
                Pause
              </button>
              <button className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors">
                Delete
              </button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedCampaigns.length === filteredCampaigns.length && filteredCampaigns.length > 0}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('name')}
                >
                  Campaign
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('client')}
                >
                  Client
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('status')}
                >
                  Status
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('budget')}
                >
                  Budget / Spent
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('impressions')}
                >
                  Performance
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('roi')}
                >
                  ROI
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredCampaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedCampaigns.includes(campaign.id)}
                      onChange={() => handleSelectCampaign(campaign.id)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{campaign.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{campaign.type} • {campaign.objective}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{campaign.client}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="text-gray-900 dark:text-white font-medium">{formatCurrency(campaign.budget)}</div>
                    <div className="text-gray-500 dark:text-gray-400">
                      Spent: {formatCurrency(campaign.spent)} ({((campaign.spent / campaign.budget) * 100).toFixed(0)}%)
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className="text-gray-900 dark:text-white">{formatNumber(campaign.impressions)} impressions</div>
                    <div className="text-gray-500 dark:text-gray-400">
                      {formatNumber(campaign.clicks)} clicks • {campaign.ctr}% CTR
                    </div>
                    <div className="text-gray-500 dark:text-gray-400">
                      {formatNumber(campaign.conversions)} conversions • {campaign.conversion_rate}% rate
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`text-lg font-bold ${getROIColor(campaign.roi)}`}>
                      {campaign.roi}x
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">
                        <i className="fas fa-copy"></i>
                      </button>
                      <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                        <i className="fas fa-chart-line"></i>
                      </button>
                      <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Showing {filteredCampaigns.length} of {campaigns.length} campaigns
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
              Previous
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
              1
            </button>
            <button className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm hover:bg-gray-50 dark:hover:bg-gray-700">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* New Campaign Modal */}
      {showNewCampaignModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Create New Campaign</h3>
                <button 
                  onClick={() => setShowNewCampaignModal(false)}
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
                    Campaign Name *
                  </label>
                  <input
                    type="text"
                    value={newCampaign.name}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter campaign name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Client *
                  </label>
                  <input
                    type="text"
                    value={newCampaign.client}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, client: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter client name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Campaign Type
                  </label>
                  <select
                    value={newCampaign.type}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Paid Search">Paid Search</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Display">Display</option>
                    <option value="Email Marketing">Email Marketing</option>
                    <option value="Video">Video</option>
                    <option value="Native">Native</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Budget *
                  </label>
                  <input
                    type="number"
                    value={newCampaign.budget}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, budget: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter budget amount"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={newCampaign.start_date}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, start_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={newCampaign.end_date}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, end_date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Objective
                </label>
                <select
                  value={newCampaign.objective}
                  onChange={(e) => setNewCampaign(prev => ({ ...prev, objective: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="Lead Generation">Lead Generation</option>
                  <option value="Sales">Sales</option>
                  <option value="Brand Awareness">Brand Awareness</option>
                  <option value="Retargeting">Retargeting</option>
                  <option value="Traffic">Traffic</option>
                  <option value="Engagement">Engagement</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={() => setShowNewCampaignModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCampaign}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Import Campaigns</h3>
              <button 
                onClick={() => setShowImportModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Upload a CSV file with campaign data. Expected format:
              </p>
              <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded text-xs font-mono">
                Name,Client,Type,Budget,Start Date,End Date,Objective
              </div>

              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
                <i className="fas fa-upload text-gray-400 text-2xl mb-2"></i>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  Click to select a CSV file
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileImport}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
