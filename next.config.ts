const withPWA = require('next-pwa')({
  dest: 'public', // جایی که service worker تولید می‌شه
  register: true, // ثبت خودکار service worker
  skipWaiting: true, // استفاده از جدیدترین نسخه service worker
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

module.exports = withPWA(nextConfig);