/*
 * ADmyBRAND Insights Dashboard - Next.js Configuration
 * Copyright (c) 2024 Soumyadip Changder
 * All rights reserved.
 */

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['localhost'],
    unoptimized: true
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
}

module.exports = nextConfig
