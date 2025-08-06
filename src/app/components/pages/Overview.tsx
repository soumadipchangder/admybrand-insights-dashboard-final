/*
 * Overview Dashboard Page - Complete with Charts, Export, and All Features
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useEffect, useRef, useState } from 'react'

// Complete mock data for the dashboard
const DASHBOARD_DATA = {
  overview_metrics: {
    total_revenue: 2847500,
    revenue_growth: 23.4,
    total_users: 156420,
    user_growth: 15.8,
    conversions: 8943,
    conversion_rate: 5.7,
    conversion_growth: 12.3,
    active_campaigns: 24,
    campaign_growth: 8.3
  },
  monthly_revenue: [
    { month: "Jan", revenue: 198000, target: 200000 },
    { month: "Feb", revenue: 215000, target: 210000 },
    { month: "Mar", revenue: 232000, target: 220000 },
    { month: "Apr", revenue: 267000, target: 250000 },
    { month: "May", revenue: 289000, target: 280000 },
    { month: "Jun", revenue: 312000, target: 300000 },
    { month: "Jul", revenue: 295000, target: 310000 },
    { month: "Aug", revenue: 334000, target: 320000 },
    { month: "Sep", revenue: 356000, target: 340000 },
    { month: "Oct", revenue: 378000, target: 360000 },
    { month: "Nov", revenue: 391000, target: 380000 },
    { month: "Dec", revenue: 419000, target: 400000 }
  ],
  traffic_sources: [
    { source: "Organic Search", users: 62840, percentage: 40.2 },
    { source: "Paid Social", users: 37928, percentage: 24.3 },
    { source: "Direct", users: 28163, percentage: 18.0 },
    { source: "Email", users: 15642, percentage: 10.0 },
    { source: "Referral", users: 7811, percentage: 5.0 },
    { source: "Other", users: 4036, percentage: 2.5 }
  ],
  client_metrics: [
    { client: "TechCorp Solutions", revenue: 485000, campaigns: 12, conversion_rate: 6.8, satisfaction: 9.2 },
    { client: "Fashion Forward", revenue: 392000, campaigns: 8, conversion_rate: 4.3, satisfaction: 8.7 },
    { client: "FoodieDelight", revenue: 328000, campaigns: 15, conversion_rate: 7.2, satisfaction: 9.5 },
    { client: "HealthWise", revenue: 267000, campaigns: 6, conversion_rate: 5.1, satisfaction: 8.9 },
    { client: "EcoGreen Products", revenue: 234000, campaigns: 9, conversion_rate: 5.8, satisfaction: 9.1 },
    { client: "SportsTech Inc", revenue: 189000, campaigns: 7, conversion_rate: 5.4, satisfaction: 8.8 },
    { client: "Beauty Brands Co", revenue: 156000, campaigns: 5, conversion_rate: 4.9, satisfaction: 9.0 },
    { client: "Auto Solutions", revenue: 134000, campaigns: 4, conversion_rate: 3.8, satisfaction: 8.5 }
  ]
}

interface SortConfig {
  key: string | null;
  direction: 'asc' | 'desc';
}

export default function Overview() {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: null, direction: 'asc' })
  const [mounted, setMounted] = useState(false)

  const revenueChartRef = useRef<HTMLCanvasElement>(null)
  const trafficChartRef = useRef<HTMLCanvasElement>(null)
  const campaignChartRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const loadCharts = async () => {
      if (typeof window !== 'undefined' && (window as any).Chart) {
        const Chart = (window as any).Chart

        // Revenue chart
        if (revenueChartRef.current) {
          const ctx = revenueChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'line',
            data: {
              labels: DASHBOARD_DATA.monthly_revenue.map(item => item.month),
              datasets: [{
                label: 'Revenue',
                data: DASHBOARD_DATA.monthly_revenue.map(item => item.revenue),
                borderColor: '#2563eb',
                backgroundColor: '#2563eb20',
                borderWidth: 3,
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
                y: {
                  ticks: {
                    callback: function(value: any) {
                      return '$' + (value / 1000) + 'K'
                    }
                  }
                }
              }
            }
          })
        }

        // Traffic chart
        if (trafficChartRef.current) {
          const ctx = trafficChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'doughnut',
            data: {
              labels: DASHBOARD_DATA.traffic_sources.map(item => item.source),
              datasets: [{
                data: DASHBOARD_DATA.traffic_sources.map(item => item.percentage),
                backgroundColor: [
                  '#2563eb', '#f59e0b', '#10b981', 
                  '#ef4444', '#8b5cf6', '#06b6d4'
                ]
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              cutout: '60%'
            }
          })
        }

        // Campaign chart
        if (campaignChartRef.current) {
          const ctx = campaignChartRef.current.getContext('2d')
          new Chart(ctx, {
            type: 'bar',
            data: {
              labels: DASHBOARD_DATA.client_metrics.slice(0, 5).map(item => item.client.split(' ')[0]),
              datasets: [{
                label: 'Revenue',
                data: DASHBOARD_DATA.client_metrics.slice(0, 5).map(item => item.revenue),
                backgroundColor: '#2563eb80',
                borderColor: '#2563eb',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false }
              },
              scales: {
                y: {
                  ticks: {
                    callback: function(value: any) {
                      return '$' + (value / 1000) + 'K'
                    }
                  }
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

  // WORKING Export functionality with copyright
  const exportToCSV = () => {
    const headers = ['Client Name', 'Revenue', 'Campaigns', 'Conversion Rate', 'Satisfaction']
    const csvContent = [
      '# ADmyBRAND Insights - Client Performance Report',
      '# Generated by: Soumyadip Changder',
      '# Copyright (c) 2024 All rights reserved',
      '# Email: soumyadipchangder22@gmail.com',
      '# Phone: +91 79086 81475',
      '# Date: ' + new Date().toISOString(),
      '',
      headers.join(','),
      ...filteredClients.map(client => [
        `"${client.client}"`,
        client.revenue,
        client.campaigns,
        client.conversion_rate,
        client.satisfaction
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `admybrand-client-performance-${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Filter and sort client data
  const filteredClients = DASHBOARD_DATA.client_metrics
    .filter(client => 
      client.client.toLowerCase().includes(searchQuery.toLowerCase())
    )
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

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Revenue Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Revenue</h3>
            <i className="fas fa-dollar-sign text-blue-600 text-lg"></i>
          </div>
          <div className="flex flex-col">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatCurrency(DASHBOARD_DATA.overview_metrics.total_revenue)}
            </div>
            <div className="flex items-center mt-2 text-sm">
              <i className="fas fa-arrow-up text-green-500 mr-1"></i>
              <span className="text-green-500 font-medium">
                +{DASHBOARD_DATA.overview_metrics.revenue_growth}%
              </span>
            </div>
          </div>
        </div>

        {/* Users Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Users</h3>
            <i className="fas fa-users text-blue-600 text-lg"></i>
          </div>
          <div className="flex flex-col">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatNumber(DASHBOARD_DATA.overview_metrics.total_users)}
            </div>
            <div className="flex items-center mt-2 text-sm">
              <i className="fas fa-arrow-up text-green-500 mr-1"></i>
              <span className="text-green-500 font-medium">
                +{DASHBOARD_DATA.overview_metrics.user_growth}%
              </span>
            </div>
          </div>
        </div>

        {/* Conversions Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Conversions</h3>
            <i className="fas fa-exchange-alt text-blue-600 text-lg"></i>
          </div>
          <div className="flex flex-col">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatNumber(DASHBOARD_DATA.overview_metrics.conversions)}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">
              {DASHBOARD_DATA.overview_metrics.conversion_rate}% conversion rate
            </div>
            <div className="flex items-center text-sm">
              <i className="fas fa-arrow-up text-green-500 mr-1"></i>
              <span className="text-green-500 font-medium">
                +{DASHBOARD_DATA.overview_metrics.conversion_growth}%
              </span>
            </div>
          </div>
        </div>

        {/* Campaigns Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Campaigns</h3>
            <i className="fas fa-bullhorn text-blue-600 text-lg"></i>
          </div>
          <div className="flex flex-col">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {DASHBOARD_DATA.overview_metrics.active_campaigns}
            </div>
            <div className="flex items-center mt-2 text-sm">
              <i className="fas fa-arrow-up text-green-500 mr-1"></i>
              <span className="text-green-500 font-medium">
                +{DASHBOARD_DATA.overview_metrics.campaign_growth}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Revenue Trend</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">Last 12 months</span>
          </div>
          <div className="h-64">
            <canvas ref={revenueChartRef}></canvas>
          </div>
        </div>

        {/* Traffic Sources Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Traffic Sources</h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">Current month</span>
          </div>
          <div className="h-64">
            <canvas ref={trafficChartRef}></canvas>
          </div>
        </div>
      </div>

      {/* Campaign Performance Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Clients Revenue</h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">Active clients</span>
        </div>
        <div className="h-64">
          <canvas ref={campaignChartRef}></canvas>
        </div>
      </div>

      {/* COMPLETE Data Table with WORKING Export */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Client Performance</h3>
            <div className="flex items-center gap-4">
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm"></i>
                <input
                  type="text"
                  placeholder="Search clients..."
                  className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button 
                onClick={exportToCSV}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <i className="fas fa-download"></i>
                Export CSV
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('client')}
                >
                  Client Name
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('revenue')}
                >
                  Revenue
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('campaigns')}
                >
                  Campaigns
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('conversion_rate')}
                >
                  Conv. Rate
                  <i className="fas fa-sort ml-1"></i>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                  onClick={() => handleSort('satisfaction')}
                >
                  Satisfaction
                  <i className="fas fa-sort ml-1"></i>
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredClients.map((client, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="font-medium text-gray-900 dark:text-white">{client.client}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {formatCurrency(client.revenue)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                      {client.campaigns}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {client.conversion_rate}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 dark:bg-gray-600 rounded-full h-2 mr-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full" 
                          style={{ width: `${(client.satisfaction / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {client.satisfaction}/10
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-3 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Showing {filteredClients.length} of {DASHBOARD_DATA.client_metrics.length} entries
          </p>
        </div>
      </div>
    </div>
  )
}
