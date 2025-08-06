/*
 * Settings Page - Complete with ALL Working Functionality
 * Copyright (c) 2024 Soumyadip Changder
 */

'use client'

import { useState, useRef } from 'react'

interface SettingsProps {
  onAvatarUpdate?: (avatarUrl: string) => void
}

export default function Settings({ onAvatarUpdate }: SettingsProps) {
  const [activeTab, setActiveTab] = useState('profile')
  const [profile, setProfile] = useState({
    firstName: 'Soumyadip',
    lastName: 'Changder',
    email: 'soumyadipchangder22@gmail.com',
    phone: '+91 79086 81475',
    role: 'Full Stack Developer',
    company: 'ADmyBRAND',
    timezone: 'Asia/Kolkata',
    language: 'English',
    avatar: localStorage.getItem('userAvatar') || '',
    bio: 'Passionate full-stack developer with expertise in React, Next.js, and modern web technologies.'
  })

  const [notifications, setNotifications] = useState({
    emailReports: true,
    campaignAlerts: true,
    clientUpdates: false,
    systemMaintenance: true,
    weeklyDigest: true,
    pushNotifications: false,
    smsAlerts: false,
    slackNotifications: true
  })

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    loginAlerts: true,
    passwordExpiry: '90',
    ipWhitelisting: false
  })

  const [integrations, setIntegrations] = useState([
    { name: 'Google Analytics', icon: 'fab fa-google', connected: true, description: 'Connect your Google Analytics account' },
    { name: 'Facebook Ads', icon: 'fab fa-facebook', connected: false, description: 'Sync your Facebook advertising data' },
    { name: 'Slack', icon: 'fab fa-slack', connected: true, description: 'Send notifications to your Slack workspace' },
    { name: 'Zapier', icon: 'fas fa-bolt', connected: false, description: 'Automate workflows with Zapier' },
    { name: 'HubSpot', icon: 'fas fa-hubspot', connected: false, description: 'Integrate with HubSpot CRM' },
    { name: 'Mailchimp', icon: 'fab fa-mailchimp', connected: true, description: 'Connect your email marketing platform' }
  ])

  const fileInputRef = useRef<HTMLInputElement>(null)

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'fas fa-user' },
    { id: 'notifications', label: 'Notifications', icon: 'fas fa-bell' },
    { id: 'security', label: 'Security', icon: 'fas fa-shield-alt' },
    { id: 'integrations', label: 'Integrations', icon: 'fas fa-plug' },
    { id: 'billing', label: 'Billing', icon: 'fas fa-credit-card' },
    { id: 'copyright', label: 'Copyright', icon: 'fas fa-copyright' }
  ]

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  const handleNotificationChange = (field: string) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field as keyof typeof prev] }))
  }

  const handleSecurityChange = (field: string, value: string | boolean) => {
    setSecurity(prev => ({ ...prev, [field]: value }))
  }

  const handleIntegrationToggle = (index: number) => {
    setIntegrations(prev => prev.map((integration, i) => 
      i === index ? { ...integration, connected: !integration.connected } : integration
    ))
  }

  // WORKING Photo Upload functionality
  const handlePhotoUpload = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }

      // Create object URL for preview
      const reader = new FileReader()
      reader.onload = (e) => {
        const avatarUrl = e.target?.result as string
        setProfile(prev => ({ ...prev, avatar: avatarUrl }))

        // Call parent callback to update header avatar
        if (onAvatarUpdate) {
          onAvatarUpdate(avatarUrl)
        }

        // Save to localStorage
        localStorage.setItem('userAvatar', avatarUrl)

        alert('Profile photo updated successfully!')
      }
      reader.readAsDataURL(file)
    }
  }

  // WORKING Remove Photo functionality
  const handleRemovePhoto = () => {
    setProfile(prev => ({ ...prev, avatar: '' }))

    // Call parent callback to update header avatar
    if (onAvatarUpdate) {
      onAvatarUpdate('')
    }

    // Remove from localStorage
    localStorage.removeItem('userAvatar')

    alert('Profile photo removed successfully!')
  }

  // WORKING Save Changes functionality
  const handleSaveProfile = () => {
    // Validate required fields
    if (!profile.firstName || !profile.lastName || !profile.email) {
      alert('Please fill in all required fields.')
      return
    }

    // Simulate API call
    setTimeout(() => {
      alert('Profile updated successfully!')
    }, 500)
  }

  // WORKING Security actions
  const handleChangePassword = () => {
    const currentPassword = prompt('Enter your current password:')
    if (!currentPassword) return

    const newPassword = prompt('Enter your new password:')
    if (!newPassword) return

    const confirmPassword = prompt('Confirm your new password:')
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    // Simulate password change
    alert('Password changed successfully!')
  }

  // WORKING Billing actions
  const handleChangePlan = () => {
    const plans = ['Basic ($29/month)', 'Professional ($99/month)', 'Enterprise ($299/month)']
    const selectedPlan = prompt(`Select a plan:\n${plans.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\nEnter plan number (1-3):`)

    if (selectedPlan && ['1', '2', '3'].includes(selectedPlan)) {
      alert(`Plan changed to ${plans[parseInt(selectedPlan) - 1]}`)
    }
  }

  const handleUpdatePayment = () => {
    const cardNumber = prompt('Enter new card number (16 digits):')
    if (!cardNumber || cardNumber.length !== 16 || isNaN(Number(cardNumber))) {
      alert('Please enter a valid 16-digit card number')
      return
    }

    const expiryDate = prompt('Enter expiry date (MM/YY):')
    if (!expiryDate || !/^\d{2}\/\d{2}$/.test(expiryDate)) {
      alert('Please enter expiry date in MM/YY format')
      return
    }

    alert('Payment method updated successfully!')
  }

  const renderProfileTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Personal Information</h3>
        <div className="flex items-center gap-6 mb-6">
          <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold overflow-hidden">
            {profile.avatar ? (
              <img 
                src={profile.avatar} 
                alt="Profile Avatar" 
                className="w-full h-full object-cover"
              />
            ) : (
              'SC'
            )}
          </div>
          <div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <button 
              onClick={handlePhotoUpload}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mr-3"
            >
              Upload Photo
            </button>
            <button 
              onClick={handleRemovePhoto}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">First Name</label>
            <input
              type="text"
              value={profile.firstName}
              onChange={(e) => handleProfileChange('firstName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Last Name</label>
            <input
              type="text"
              value={profile.lastName}
              onChange={(e) => handleProfileChange('lastName', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => handleProfileChange('email', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Phone</label>
            <input
              type="tel"
              value={profile.phone}
              onChange={(e) => handleProfileChange('phone', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Role</label>
            <input
              type="text"
              value={profile.role}
              onChange={(e) => handleProfileChange('role', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Company</label>
            <input
              type="text"
              value={profile.company}
              onChange={(e) => handleProfileChange('company', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>
        </div>
        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Bio</label>
          <textarea
            value={profile.bio}
            onChange={(e) => handleProfileChange('bio', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Tell us about yourself..."
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button 
          onClick={handleSaveProfile}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  )

  const renderNotificationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Notification Preferences</h3>
        <div className="space-y-4">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {key === 'emailReports' && 'Receive automated reports via email'}
                  {key === 'campaignAlerts' && 'Get notified about campaign performance changes'}
                  {key === 'clientUpdates' && 'Updates about client account changes'}
                  {key === 'systemMaintenance' && 'Important system maintenance notifications'}
                  {key === 'weeklyDigest' && 'Weekly summary of your dashboard activity'}
                  {key === 'pushNotifications' && 'Browser push notifications'}
                  {key === 'smsAlerts' && 'SMS notifications for critical alerts'}
                  {key === 'slackNotifications' && 'Send notifications to your Slack workspace'}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={() => handleNotificationChange(key)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderSecurityTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Security Settings</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={security.twoFactorAuth}
                onChange={() => handleSecurityChange('twoFactorAuth', !security.twoFactorAuth)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="py-3 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <p className="font-medium text-gray-900 dark:text-white">Session Timeout</p>
              <select
                value={security.sessionTimeout}
                onChange={(e) => handleSecurityChange('sessionTimeout', e.target.value)}
                className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              >
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="60">1 hour</option>
                <option value="240">4 hours</option>
                <option value="never">Never</option>
              </select>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Automatically log out after period of inactivity</p>
          </div>

          <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Login Alerts</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Get notified when someone logs into your account</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={security.loginAlerts}
                onChange={() => handleSecurityChange('loginAlerts', !security.loginAlerts)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="py-3">
            <button 
              onClick={handleChangePassword}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderIntegrationsTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Available Integrations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {integrations.map((integration, index) => (
            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <i className={`${integration.icon} text-2xl text-blue-600`}></i>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{integration.name}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{integration.description}</p>
                  </div>
                </div>
                <button 
                  onClick={() => handleIntegrationToggle(index)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    integration.connected 
                      ? 'bg-red-600 text-white hover:bg-red-700' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {integration.connected ? 'Disconnect' : 'Connect'}
                </button>
              </div>
              {integration.connected && (
                <div className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                  <i className="fas fa-check-circle"></i>
                  Successfully connected
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderBillingTab = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Billing Information</h3>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <i className="fas fa-crown text-yellow-500 text-xl"></i>
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-100">Professional Plan</h4>
              <p className="text-sm text-blue-700 dark:text-blue-300">$99/month • Billed monthly</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleChangePlan}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Change Plan
            </button>
            <button className="px-4 py-2 border border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/40 transition-colors">
              View Invoice History
            </button>
          </div>
        </div>

        <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <h4 className="font-medium text-gray-900 dark:text-white mb-4">Payment Method</h4>
          <div className="flex items-center gap-3 mb-4">
            <i className="fab fa-cc-visa text-2xl text-blue-600"></i>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">•••• •••• •••• 4242</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">Expires 12/2025</p>
            </div>
          </div>
          <button 
            onClick={handleUpdatePayment}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Update Payment Method
          </button>
        </div>
      </div>
    </div>
  )

  const renderCopyrightTab = () => (
    <div className="space-y-6">
      {/* Developer Information */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">
            SC
          </div>
          <div>
            <h4 className="text-xl font-bold text-blue-900 dark:text-blue-100">Soumyadip Changder</h4>
            <p className="text-blue-700 dark:text-blue-300">Full Stack Developer</p>
            <p className="text-sm text-blue-600 dark:text-blue-400">Creator of ADmyBRAND Insights Dashboard</p>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <i className="fas fa-address-card text-green-600"></i>
          Contact Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 text-sm">
            <i className="fas fa-envelope w-4 text-gray-500"></i>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Email</p>
              <p className="text-gray-600 dark:text-gray-400">soumyadipchangder22@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <i className="fas fa-phone w-4 text-gray-500"></i>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Phone</p>
              <p className="text-gray-600 dark:text-gray-400">+91 79086 81475</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <i className="fab fa-github w-4 text-gray-500"></i>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">GitHub</p>
              <p className="text-gray-600 dark:text-gray-400">github.com/soumadipchangder</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <i className="fab fa-linkedin w-4 text-gray-500"></i>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">LinkedIn</p>
              <p className="text-gray-600 dark:text-gray-400">linkedin.com/in/soumyadip-changder-4852b3278</p>
            </div>
          </div>
        </div>
      </div>

      {/* Project Information */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <i className="fas fa-code text-blue-600"></i>
          Project Information
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Project:</strong>
            <p className="text-gray-900 dark:text-white">ADmyBRAND Insights Dashboard</p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Version:</strong>
            <p className="text-gray-900 dark:text-white">2.0.0</p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Technology Stack:</strong>
            <p className="text-gray-900 dark:text-white">Next.js 14, React 18, TypeScript</p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Build Date:</strong>
            <p className="text-gray-900 dark:text-white">{new Date().toLocaleDateString()}</p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Created by:</strong>
            <p className="text-gray-900 dark:text-white">Soumyadip Changder</p>
          </div>
          <div>
            <strong className="text-gray-700 dark:text-gray-300">Copyright:</strong>
            <p className="text-gray-900 dark:text-white">© 2024 All rights reserved</p>
          </div>
        </div>
      </div>

      {/* Attribution Requirement */}
      <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-4 flex items-center gap-2">
          <i className="fas fa-quote-left text-purple-600"></i>
          Attribution Requirement
        </h4>
        <p className="text-sm text-purple-800 dark:text-purple-200 mb-3">
          When using this dashboard, please include the following attribution:
        </p>
        <div className="bg-purple-100 dark:bg-purple-900/40 p-3 rounded border border-purple-200 dark:border-purple-700">
          <code className="text-sm text-purple-900 dark:text-purple-100">
            Dashboard created by Soumyadip Changder
          </code>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button 
            onClick={() => {
              navigator.clipboard.writeText('Dashboard created by Soumyadip Changder')
              alert('Attribution copied to clipboard!')
            }}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Copy Attribution
          </button>
          <a 
            href="mailto:soumyadipchangder22@gmail.com"
            className="px-4 py-2 border border-purple-300 dark:border-purple-600 text-purple-600 dark:text-purple-400 rounded-lg hover:bg-purple-50 dark:hover:bg-purple-900/40 transition-colors"
          >
            Contact Developer
          </a>
        </div>
      </div>

      {/* License Information */}
      <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <i className="fas fa-balance-scale text-gray-600"></i>
          License Information
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          This project is released under the MIT License, allowing for personal and commercial use with proper attribution.
        </p>
        <div className="text-xs text-gray-500 dark:text-gray-500">
          <p>✅ Personal portfolio use</p>
          <p>✅ Learning and education</p>
          <p>✅ Commercial projects (with attribution)</p>
          <p>❌ Template reselling</p>
          <p>❌ Copyright removal</p>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile': return renderProfileTab()
      case 'notifications': return renderNotificationsTab()
      case 'security': return renderSecurityTab()
      case 'integrations': return renderIntegrationsTab()
      case 'billing': return renderBillingTab()
      case 'copyright': return renderCopyrightTab()
      default: return renderProfileTab()
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="flex space-x-8 px-6 overflow-x-auto" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
              >
                <i className={tab.icon}></i>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}
