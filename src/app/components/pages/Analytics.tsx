/*
 * Analytics Page - Complete Analytics Dashboard with WORKING Export
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useEffect, useRef, useState } from 'react'

const ANALYTICS_DATA = {
  traffic_analytics: {
    total_sessions: 245678,
    unique_visitors: 189432,
    page_views: 876543,
    bounce_rate: 32.4,
    avg_session_duration: '3:24',
    pages_per_session: 3.8
  },
  hourly_traffic: [
    { hour: '00:00', sessions: 145 },
    { hour: '01:00', sessions: 123 },
    { hour: '02:00', sessions: 98 },
    { hour: '03:00', sessions: 87 },
    { hour: '04:00', sessions: 76 },
    { hour: '05:00', sessions: 112 },
    { hour: '06:00', sessions: 234 },
    { hour: '07:00', sessions: 456 },
    { hour: '08:00', sessions: 678 },
    { hour: '09:00', sessions: 890 },
    { hour: '10:00', sessions: 1023 },
    { hour: '11:00', sessions: 1145 },
    { hour: '12:00', sessions: 1234 },
    { hour: '13:00', sessions: 1189 },
    { hour: '14:00', sessions: 1098 },
    { hour: '15:00', sessions: 987 },
    { hour: '16:00', sessions: 876 },
    { hour: '17:00', sessions: 765 },
    { hour: '18:00', sessions: 654 },
    { hour: '19:00', sessions: 543 },
    { hour: '20:00', sessions: 432 },
    { hour: '21:00', sessions: 321 },
    { hour: '22:00', sessions: 234 },
    { hour: '23:00', sessions: 189 }
  ],
  device_breakdown: [
    { device: 'Desktop', sessions: 123456, percentage: 50.3 },
    { device: 'Mobile', sessions: 98765, percentage: 40.2 },
    { device: 'Tablet', sessions: 23457, percentage: 9.5 }
  ],
  top_pages: [
    { page: '/dashboard', views: 45632, bounce_rate: 28.5, avg_time: '4:32' },
    { page: '/campaigns', views: 32145, bounce_rate: 31.2, avg_time: '3:45' },
    { page: '/analytics', views: 28976, bounce_rate: 35.8, avg_time: '5:12' },
    { page: '/clients', views: 19834, bounce_rate: 29.7, avg_time: '2:58' },
    { page: '/reports', views: 15672, bounce_rate: 33.4, avg_time: '6:23' },
    { page: '/settings', views: 12456, bounce_rate: 45.2, avg_time: '1:45' }
  ],
  user_behavior: {
    new_vs_returning: [
      { type: 'New Users', count: 78234, percentage: 41.3 },
      { type: 'Returning Users', count: 111198, percentage: 58.7 }
    ],
    acquisition_channels: [
      { channel: 'Organic Search', users: 62840, cost_per_acquisition: 0 },
      { channel: 'Paid Search', users: 37928, cost_per_acquisition: 12.50 },
      { channel: 'Social Media', users: 28163, cost_per_acquisition: 8.75 },
      { channel: 'Email Marketing', users: 15642, cost_per_acquisition: 3.25 },
      { channel: 'Direct Traffic', users: 23891, cost_per_acquisition: 0 },
      { channel: 'Referral', users: 7811, cost_per_acquisition: 5.50 }
    ]
  }
}

export default function Analytics() {
  const [mounted, setMounted] = useState(false)
  const [dateRange, setDateRange] = useState('7d')
  const [showExportModal, setShowExportModal] = useState(false)

  const trafficChartRef = useRef<HTMLCanvasElement>(null)
  const deviceChartRef = useRef<HTMLCanvasElement>(null)
  const userTypeChartRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const loadCharts = async () => {
      if (typeof window !== 'undefined' && (window as any).Chart) {
        const Chart = (window as any).Chart

        // Hourly traffic chart
        if (trafficChartRef.current) {
          const ctx = trafficChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'line',
            data: {
              labels: ANALYTICS_DATA.hourly_traffic.map(item => item.hour),
              datasets: [{
                label: 'Sessions',
                data: ANALYTICS_DATA.hourly_traffic.map(item => item.sessions),
                borderColor: '#10b981',
                backgroundColor: '#10b98120',
                borderWidth: 2,
                fill: true,
                tension: 0.4
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false }
              },
              scales: {
                x: {
                  ticks: {
                    maxTicksLimit: 8
                  }
                }
              }
            }
          })
        }

        // Device breakdown chart
        if (deviceChartRef.current) {
          const ctx = deviceChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'pie',
            data: {
              labels: ANALYTICS_DATA.device_breakdown.map(item => item.device),
              datasets: [{
                data: ANALYTICS_DATA.device_breakdown.map(item => item.percentage),
                backgroundColor: ['#2563eb', '#f59e0b', '#ef4444']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom'
                }
              }
            }
          })
        }

        // User type chart
        if (userTypeChartRef.current) {
          const ctx = userTypeChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'doughnut',
            data: {
              labels: ANALYTICS_DATA.user_behavior.new_vs_returning.map(item => item.type),
              datasets: [{
                data: ANALYTICS_DATA.user_behavior.new_vs_returning.map(item => item.count),
                backgroundColor: ['#8b5cf6', '#06b6d4']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '60%',
              plugins: {
                legend: {
                  position: 'bottom'
                }
              }
            }
          })
        }
      }
    }

    const timer = setTimeout(loadCharts, 500)
    return () => clearTimeout(timer)
  }, [mounted])

  const formatNumber = (number: number) => {
    return new Intl.NumberFormat('en-US').format(number)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount)
  }

  // WORKING Export functionality with options
  const handleExportReport = () => {
    setShowExportModal(true)
  }

  const exportToPDF = async () => {
    try {
      // Dynamically import jsPDF
      const { jsPDF } = await import('jspdf')
      const html2canvas = (await import('html2canvas')).default

      const pdf = new jsPDF('p', 'mm', 'a4')

      // Add header
      pdf.setFontSize(20)
      pdf.text('ADmyBRAND Analytics Report', 20, 30)

      pdf.setFontSize(12)
      pdf.text('Generated by: Soumyadip Changder', 20, 40)
      pdf.text('Email: soumyadipchangder22@gmail.com', 20, 47)
      pdf.text('Phone: +91 79086 81475', 20, 54)
      pdf.text(`Date: ${new Date().toLocaleDateString()}`, 20, 61)
      pdf.text(`Period: ${dateRange}`, 20, 68)

      // Add analytics data
      pdf.setFontSize(16)
      pdf.text('Analytics Overview', 20, 85)

      pdf.setFontSize(12)
      let yPos = 95

      // Key metrics
      pdf.text(`Total Sessions: ${formatNumber(ANALYTICS_DATA.traffic_analytics.total_sessions)}`, 20, yPos)
      yPos += 7
      pdf.text(`Unique Visitors: ${formatNumber(ANALYTICS_DATA.traffic_analytics.unique_visitors)}`, 20, yPos)
      yPos += 7
      pdf.text(`Page Views: ${formatNumber(ANALYTICS_DATA.traffic_analytics.page_views)}`, 20, yPos)
      yPos += 7
      pdf.text(`Bounce Rate: ${ANALYTICS_DATA.traffic_analytics.bounce_rate}%`, 20, yPos)
      yPos += 7
      pdf.text(`Avg Session Duration: ${ANALYTICS_DATA.traffic_analytics.avg_session_duration}`, 20, yPos)
      yPos += 7
      pdf.text(`Pages per Session: ${ANALYTICS_DATA.traffic_analytics.pages_per_session}`, 20, yPos)

      yPos += 15
      pdf.setFontSize(16)
      pdf.text('Device Breakdown', 20, yPos)
      yPos += 10

      pdf.setFontSize(12)
      ANALYTICS_DATA.device_breakdown.forEach(device => {
        pdf.text(`${device.device}: ${device.percentage}% (${formatNumber(device.sessions)} sessions)`, 20, yPos)
        yPos += 7
      })

      yPos += 10
      pdf.setFontSize(16)
      pdf.text('Top Pages Performance', 20, yPos)
      yPos += 10

      pdf.setFontSize(12)
      ANALYTICS_DATA.top_pages.forEach(page => {
        pdf.text(`${page.page}: ${formatNumber(page.views)} views, ${page.bounce_rate}% bounce rate`, 20, yPos)
        yPos += 7
      })

      // Add footer
      pdf.setFontSize(10)
      pdf.text('© 2024 Soumyadip Changder. All rights reserved.', 20, 280)

      pdf.save(`analytics-report-${new Date().toISOString().split('T')[0]}.pdf`)
      setShowExportModal(false)
    } catch (error) {
      console.error('Export to PDF failed:', error)
      alert('Export failed. Please try again.')
    }
  }

  const exportToDOCX = () => {
    // Create a comprehensive text content for DOCX-style export
    const docContent = [
      'ADmyBRAND Analytics Report',
      '========================',
      '',
      'Generated by: Soumyadip Changder',
      'Email: soumyadipchangder22@gmail.com',
      'Phone: +91 79086 81475',
      `Date: ${new Date().toLocaleDateString()}`,
      `Period: ${dateRange}`,
      '',
      'ANALYTICS OVERVIEW',
      '==================',
      '',
      'Key Metrics:',
      `-----------`,
      `Total Sessions: ${formatNumber(ANALYTICS_DATA.traffic_analytics.total_sessions)}`,
      `Unique Visitors: ${formatNumber(ANALYTICS_DATA.traffic_analytics.unique_visitors)}`,
      `Page Views: ${formatNumber(ANALYTICS_DATA.traffic_analytics.page_views)}`,
      `Bounce Rate: ${ANALYTICS_DATA.traffic_analytics.bounce_rate}%`,
      `Average Session Duration: ${ANALYTICS_DATA.traffic_analytics.avg_session_duration}`,
      `Pages per Session: ${ANALYTICS_DATA.traffic_analytics.pages_per_session}`,
      '',
      'Device Breakdown:',
      '----------------',
      ...ANALYTICS_DATA.device_breakdown.map(device => 
        `${device.device}: ${device.percentage}% (${formatNumber(device.sessions)} sessions)`
      ),
      '',
      'Top Pages Performance:',
      '---------------------',
      ...ANALYTICS_DATA.top_pages.map(page => 
        `${page.page}: ${formatNumber(page.views)} views, ${page.bounce_rate}% bounce rate, ${page.avg_time} avg time`
      ),
      '',
      'Acquisition Channels:',
      '--------------------',
      ...ANALYTICS_DATA.user_behavior.acquisition_channels.map(channel => 
        `${channel.channel}: ${formatNumber(channel.users)} users, CPA: ${channel.cost_per_acquisition > 0 ? formatCurrency(channel.cost_per_acquisition) : 'Free'}`
      ),
      '',
      'User Behavior:',
      '-------------',
      ...ANALYTICS_DATA.user_behavior.new_vs_returning.map(user => 
        `${user.type}: ${formatNumber(user.count)} (${user.percentage}%)`
      ),
      '',
      '© 2024 Soumyadip Changder. All rights reserved.'
    ].join('\n')

    const blob = new Blob([docContent], { type: 'text/plain;charset=utf-8' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `analytics-report-${new Date().toISOString().split('T')[0]}.txt`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    setShowExportModal(false)
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Analytics Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track your website performance and user behavior</p>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="1d">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          <button 
            onClick={handleExportReport}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <i className="fas fa-download mr-2"></i>
            Export Report
          </button>
        </div>
      </div>

      {/* Analytics KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Sessions</h3>
            <i className="fas fa-chart-line text-green-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatNumber(ANALYTICS_DATA.traffic_analytics.total_sessions)}
          </div>
          <div className="text-xs text-green-600 mt-1">
            <i className="fas fa-arrow-up mr-1"></i>
            +12.5% vs last period
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Unique Visitors</h3>
            <i className="fas fa-user-friends text-purple-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatNumber(ANALYTICS_DATA.traffic_analytics.unique_visitors)}
          </div>
          <div className="text-xs text-green-600 mt-1">
            <i className="fas fa-arrow-up mr-1"></i>
            +8.3% vs last period
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Page Views</h3>
            <i className="fas fa-eye text-orange-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatNumber(ANALYTICS_DATA.traffic_analytics.page_views)}
          </div>
          <div className="text-xs text-green-600 mt-1">
            <i className="fas fa-arrow-up mr-1"></i>
            +15.7% vs last period
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Bounce Rate</h3>
            <i className="fas fa-chart-bar text-red-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {ANALYTICS_DATA.traffic_analytics.bounce_rate}%
          </div>
          <div className="text-xs text-red-600 mt-1">
            <i className="fas fa-arrow-down mr-1"></i>
            -2.1% vs last period
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Session</h3>
            <i className="fas fa-clock text-indigo-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {ANALYTICS_DATA.traffic_analytics.avg_session_duration}
          </div>
          <div className="text-xs text-green-600 mt-1">
            <i className="fas fa-arrow-up mr-1"></i>
            +0:23 vs last period
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Pages/Session</h3>
            <i className="fas fa-file-alt text-teal-600 text-lg"></i>
          </div>
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {ANALYTICS_DATA.traffic_analytics.pages_per_session}
          </div>
          <div className="text-xs text-green-600 mt-1">
            <i className="fas fa-arrow-up mr-1"></i>
            +0.3 vs last period
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {/* Hourly Traffic Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Hourly Traffic</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">Sessions by hour</span>
          </div>
          <div className="h-64">
            <canvas ref={trafficChartRef}></canvas>
          </div>
        </div>

        {/* Device Breakdown Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Device Breakdown</h3>
          <div className="h-64">
            <canvas ref={deviceChartRef}></canvas>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Types Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">New vs Returning Users</h3>
          <div className="h-64">
            <canvas ref={userTypeChartRef}></canvas>
          </div>
        </div>

        {/* Acquisition Channels */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Acquisition Channels</h3>
          <div className="space-y-4">
            {ANALYTICS_DATA.user_behavior.acquisition_channels.map((channel, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                  <span className="text-sm font-medium text-gray-900 dark:text-white">{channel.channel}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">
                    {formatNumber(channel.users)}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    CPA: {channel.cost_per_acquisition > 0 ? formatCurrency(channel.cost_per_acquisition) : 'Free'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Pages Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Pages Performance</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Bounce Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Avg Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Performance
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {ANALYTICS_DATA.top_pages.map((page, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900 dark:text-white">{page.page}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {formatNumber(page.views)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {page.bounce_rate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {page.avg_time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                        <div 
                          className={`h-2 rounded-full ${
                            page.bounce_rate < 30 ? 'bg-green-500' :
                            page.bounce_rate < 40 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.max(20, 100 - page.bounce_rate)}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-medium text-gray-900 dark:text-white">
                        {page.bounce_rate < 30 ? 'Excellent' :
                         page.bounce_rate < 40 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Export Analytics Report</h3>
              <button 
                onClick={() => setShowExportModal(false)}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Choose your preferred export format:
              </p>

              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={exportToPDF}
                  className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <i className="fas fa-file-pdf text-red-600 text-xl"></i>
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">Export as PDF</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Professional report with charts and data</div>
                  </div>
                </button>

                <button
                  onClick={exportToDOCX}
                  className="flex items-center gap-3 p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <i className="fas fa-file-word text-blue-600 text-xl"></i>
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">Export as Document</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Text-based report for editing</div>
                  </div>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setShowExportModal(false)}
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
