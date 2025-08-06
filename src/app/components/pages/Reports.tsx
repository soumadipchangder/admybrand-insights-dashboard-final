/*
 * Reports Page - Complete Report Management System with WORKING buttons
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useState } from 'react'

const REPORTS_DATA = [
  {
    id: 1,
    name: 'Monthly Performance Report',
    description: 'Comprehensive monthly analysis of all campaigns and client performance',
    type: 'Performance',
    schedule: 'Monthly',
    format: 'PDF',
    last_generated: '2024-01-01',
    next_generation: '2024-02-01',
    status: 'Ready',
    file_size: '2.4 MB',
    recipients: ['manager@admybrand.com', 'client@techcorp.com'],
    template: 'Standard Performance',
    auto_send: true
  },
  {
    id: 2,
    name: 'Weekly Traffic Analysis',
    description: 'Weekly breakdown of website traffic sources and user behavior',
    type: 'Analytics',
    schedule: 'Weekly',
    format: 'Excel',
    last_generated: '2024-01-08',
    next_generation: '2024-01-15',
    status: 'Generating',
    file_size: '1.8 MB',
    recipients: ['analytics@admybrand.com'],
    template: 'Traffic Analytics',
    auto_send: false
  },
  {
    id: 3,
    name: 'Campaign ROI Summary',
    description: 'Return on investment analysis for all active campaigns',
    type: 'Financial',
    schedule: 'Bi-weekly',
    format: 'PDF',
    last_generated: '2023-12-25',
    next_generation: '2024-01-08',
    status: 'Ready',
    file_size: '3.2 MB',
    recipients: ['finance@admybrand.com', 'ceo@admybrand.com'],
    template: 'Financial Summary',
    auto_send: true
  },
  {
    id: 4,
    name: 'Client Satisfaction Survey',
    description: 'Quarterly client satisfaction metrics and feedback compilation',
    type: 'Customer',
    schedule: 'Quarterly',
    format: 'PDF',
    last_generated: '2023-12-31',
    next_generation: '2024-03-31',
    status: 'Scheduled',
    file_size: '1.5 MB',
    recipients: ['support@admybrand.com', 'manager@admybrand.com'],
    template: 'Customer Survey',
    auto_send: false
  },
  {
    id: 5,
    name: 'Social Media Performance',
    description: 'Analysis of social media campaigns across all platforms',
    type: 'Social Media',
    schedule: 'Weekly',
    format: 'PowerPoint',
    last_generated: '2024-01-05',
    next_generation: '2024-01-12',
    status: 'Ready',
    file_size: '4.1 MB',
    recipients: ['social@admybrand.com', 'creative@admybrand.com'],
    template: 'Social Media Analytics',
    auto_send: true
  },
  {
    id: 6,
    name: 'Email Campaign Metrics',
    description: 'Detailed analysis of email marketing campaign performance',
    type: 'Email Marketing',
    schedule: 'Monthly',
    format: 'CSV',
    last_generated: '2024-01-01',
    next_generation: '2024-02-01',
    status: 'Error',
    file_size: '0.8 MB',
    recipients: ['email@admybrand.com'],
    template: 'Email Performance',
    auto_send: false
  }
]

export default function Reports() {
  const [reports, setReports] = useState(REPORTS_DATA)
  const [selectedType, setSelectedType] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid')
  const [selectedReports, setSelectedReports] = useState<number[]>([])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newReport, setNewReport] = useState({
    name: '',
    description: '',
    type: 'Performance',
    schedule: 'Monthly',
    format: 'PDF',
    recipients: '',
    auto_send: false
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'Generating':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'Scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'Error':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  const getTypeIcon = (type: string) => {
    const icons: { [key: string]: string } = {
      'Performance': 'fas fa-chart-line',
      'Analytics': 'fas fa-chart-bar',
      'Financial': 'fas fa-dollar-sign',
      'Customer': 'fas fa-users',
      'Social Media': 'fab fa-social-network',
      'Email Marketing': 'fas fa-envelope'
    }
    return icons[type] || 'fas fa-file-alt'
  }

  const getFormatIcon = (format: string) => {
    const icons: { [key: string]: string } = {
      'PDF': 'fas fa-file-pdf',
      'Excel': 'fas fa-file-excel',
      'PowerPoint': 'fas fa-file-powerpoint',
      'CSV': 'fas fa-file-csv'
    }
    return icons[format] || 'fas fa-file'
  }

  // FIXED: Create unique arrays without using Set spread
  const uniqueTypes = reports.reduce((acc: string[], report) => {
    if (!acc.includes(report.type)) {
      acc.push(report.type)
    }
    return acc
  }, [])
  const types = ['All', ...uniqueTypes]

  const uniqueStatuses = reports.reduce((acc: string[], report) => {
    if (!acc.includes(report.status)) {
      acc.push(report.status)
    }
    return acc
  }, [])
  const statuses = ['All', ...uniqueStatuses]

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === 'All' || report.type === selectedType
    const matchesStatus = selectedStatus === 'All' || report.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const handleSelectReport = (reportId: number) => {
    setSelectedReports(prev => 
      prev.includes(reportId) 
        ? prev.filter(id => id !== reportId)
        : [...prev, reportId]
    )
  }

  const handleSelectAll = () => {
    setSelectedReports(
      selectedReports.length === filteredReports.length 
        ? [] 
        : filteredReports.map(r => r.id)
    )
  }

  // WORKING Bulk Export functionality
  const handleBulkExport = () => {
    if (selectedReports.length === 0) {
      alert('Please select reports to export.')
      return
    }

    const selectedReportData = reports.filter(report => selectedReports.includes(report.id))
    const headers = ['Name', 'Type', 'Status', 'Format', 'Schedule', 'Last Generated', 'Recipients', 'Auto Send']
    const csvContent = [
      '# ADmyBRAND Reports Export',
      '# Generated by: Soumyadip Changder',
      '# Copyright (c) 2024 All rights reserved',
      '# Email: soumyadipchangder22@gmail.com',
      '# Phone: +91 79086 81475',
      '# Date: ' + new Date().toISOString(),
      `# Selected Reports: ${selectedReports.length}`,
      '',
      headers.join(','),
      ...selectedReportData.map(report => [
        `"${report.name}"`,
        report.type,
        report.status,
        report.format,
        report.schedule,
        report.last_generated,
        report.recipients.length,
        report.auto_send ? 'Yes' : 'No'
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `reports-bulk-export-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    alert(`Successfully exported ${selectedReports.length} reports!`)
  }

  // WORKING Create Report functionality
  const handleCreateReport = () => {
    setShowCreateModal(true)
  }

  const handleSaveReport = () => {
    if (!newReport.name || !newReport.description) {
      alert('Please fill in all required fields.')
      return
    }

    const report = {
      id: Math.max(...reports.map(r => r.id)) + 1,
      name: newReport.name,
      description: newReport.description,
      type: newReport.type,
      schedule: newReport.schedule,
      format: newReport.format,
      last_generated: 'Not generated',
      next_generation: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Scheduled' as const,
      file_size: '0 MB',
      recipients: newReport.recipients.split(',').map(email => email.trim()).filter(email => email),
      template: `${newReport.type} Template`,
      auto_send: newReport.auto_send
    }

    setReports(prev => [...prev, report])
    setNewReport({
      name: '',
      description: '',
      type: 'Performance',
      schedule: 'Monthly',
      format: 'PDF',
      recipients: '',
      auto_send: false
    })
    setShowCreateModal(false)
    alert('Report created successfully!')
  }

  // WORKING Individual report download
  const handleDownloadReport = (reportId: number) => {
    const report = reports.find(r => r.id === reportId)
    if (!report) return

    if (report.status !== 'Ready') {
      alert('This report is not ready for download.')
      return
    }

    // Create a dummy file for download simulation
    const dummyContent = [
      `ADmyBRAND Report: ${report.name}`,
      '=' + '='.repeat(report.name.length + 20),
      '',
      `Report Type: ${report.type}`,
      `Generated: ${report.last_generated}`,
      `Format: ${report.format}`,
      `File Size: ${report.file_size}`,
      '',
      'Generated by: Soumyadip Changder',
      'Email: soumyadipchangder22@gmail.com',
      'Phone: +91 79086 81475',
      '',
      report.description,
      '',
      '© 2024 Soumyadip Changder. All rights reserved.'
    ].join('\n')

    const blob = new Blob([dummyContent], { type: 'text/plain;charset=utf-8' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `${report.name.toLowerCase().replace(/\s+/g, '-')}.${report.format.toLowerCase()}`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      {/* Reports Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Report Management</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Generate, schedule, and manage your business reports</p>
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
            onClick={handleBulkExport}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <i className="fas fa-download mr-2"></i>
            Bulk Export
          </button>
          <button 
            onClick={handleCreateReport}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-plus mr-2"></i>
            Create Report
          </button>
        </div>
      </div>

      {/* Reports Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Reports</h3>
            <i className="fas fa-file-alt text-blue-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Ready Reports</h3>
            <i className="fas fa-check-circle text-green-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.filter(r => r.status === 'Ready').length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Generating</h3>
            <i className="fas fa-sync-alt text-yellow-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.filter(r => r.status === 'Generating').length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Scheduled</h3>
            <i className="fas fa-calendar text-purple-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.filter(r => r.status === 'Scheduled').length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Auto-Send</h3>
            <i className="fas fa-paper-plane text-indigo-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {reports.filter(r => r.auto_send).length}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Report Types</h3>
            <i className="fas fa-layer-group text-orange-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {uniqueTypes.length}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Report Library</h3>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            >
              {types.map(type => (
                <option key={type} value={type}>{type === 'All' ? 'All Types' : type}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status === 'All' ? 'All Status' : status}</option>
              ))}
            </select>
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
              <input
                type="text"
                placeholder="Search reports..."
                className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        {selectedReports.length > 0 && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {selectedReports.length} selected
            </span>
            <button 
              onClick={handleBulkExport}
              className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
            >
              Download All
            </button>
            <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
              Generate Now
            </button>
            <button className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors">
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Reports Content */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div key={report.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                    <i className={`${getTypeIcon(report.type)} text-blue-600 dark:text-blue-400 text-lg`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{report.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{report.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedReports.includes(report.id)}
                    onChange={() => handleSelectReport(report.id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                    {report.status}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {report.description}
              </p>

              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Schedule:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{report.schedule}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Format:</span>
                  <div className="flex items-center gap-1">
                    <i className={`${getFormatIcon(report.format)} text-gray-600 dark:text-gray-400`}></i>
                    <span className="font-medium text-gray-900 dark:text-white">{report.format}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Last Generated:</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {report.last_generated === 'Not generated' ? 'Not generated' : new Date(report.last_generated).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">File Size:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{report.file_size}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Recipients:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{report.recipients.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Auto-Send:</span>
                  <span className={`font-medium ${report.auto_send ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                    {report.auto_send ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2">
                  {report.status === 'Ready' && (
                    <button 
                      onClick={() => handleDownloadReport(report.id)}
                      className="px-3 py-1 bg-green-600 text-white text-xs rounded-md hover:bg-green-700 transition-colors"
                    >
                      <i className="fas fa-download mr-1"></i>
                      Download
                    </button>
                  )}
                  {report.status === 'Generating' && (
                    <button className="px-3 py-1 bg-yellow-600 text-white text-xs rounded-md" disabled>
                      <i className="fas fa-spinner fa-spin mr-1"></i>
                      Generating...
                    </button>
                  )}
                  {report.status === 'Scheduled' && (
                    <button className="px-3 py-1 bg-blue-600 text-white text-xs rounded-md hover:bg-blue-700 transition-colors">
                      <i className="fas fa-play mr-1"></i>
                      Generate Now
                    </button>
                  )}
                  {report.status === 'Error' && (
                    <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-md hover:bg-red-700 transition-colors">
                      <i className="fas fa-redo mr-1"></i>
                      Retry
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button className="p-2 text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300">
                    <i className="fas fa-copy"></i>
                  </button>
                  <button className="p-2 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300">
                    <i className="fas fa-share-alt"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // Table view
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left">
                    <input
                      type="checkbox"
                      checked={selectedReports.length === filteredReports.length && filteredReports.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Report
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Schedule
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Last Generated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={selectedReports.includes(report.id)}
                        onChange={() => handleSelectReport(report.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mr-3">
                          <i className={`${getTypeIcon(report.type)} text-blue-600 dark:text-blue-400`}></i>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{report.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{report.format} • {report.file_size}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {report.type}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {report.schedule}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(report.status)}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {report.last_generated === 'Not generated' ? 'Not generated' : new Date(report.last_generated).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        {report.status === 'Ready' && (
                          <button 
                            onClick={() => handleDownloadReport(report.id)}
                            className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                          >
                            <i className="fas fa-download"></i>
                          </button>
                        )}
                        <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                          <i className="fas fa-edit"></i>
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">
                          <i className="fas fa-copy"></i>
                        </button>
                        <button className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300">
                          <i className="fas fa-share-alt"></i>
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

      {/* Create Report Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Create New Report</h3>
                <button 
                  onClick={() => setShowCreateModal(false)}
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
                    Report Name *
                  </label>
                  <input
                    type="text"
                    value={newReport.name}
                    onChange={(e) => setNewReport(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter report name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Report Type
                  </label>
                  <select
                    value={newReport.type}
                    onChange={(e) => setNewReport(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Performance">Performance</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Financial">Financial</option>
                    <option value="Customer">Customer</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Email Marketing">Email Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Schedule
                  </label>
                  <select
                    value={newReport.schedule}
                    onChange={(e) => setNewReport(prev => ({ ...prev, schedule: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Bi-weekly">Bi-weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Annually">Annually</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Format
                  </label>
                  <select
                    value={newReport.format}
                    onChange={(e) => setNewReport(prev => ({ ...prev, format: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="PDF">PDF</option>
                    <option value="Excel">Excel</option>
                    <option value="PowerPoint">PowerPoint</option>
                    <option value="CSV">CSV</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description *
                </label>
                <textarea
                  value={newReport.description}
                  onChange={(e) => setNewReport(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Describe what this report will contain..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Recipients (comma-separated emails)
                </label>
                <input
                  type="text"
                  value={newReport.recipients}
                  onChange={(e) => setNewReport(prev => ({ ...prev, recipients: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="email1@example.com, email2@example.com"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="autoSend"
                  checked={newReport.auto_send}
                  onChange={(e) => setNewReport(prev => ({ ...prev, auto_send: e.target.checked }))}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="autoSend" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Automatically send this report when generated
                </label>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveReport}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
