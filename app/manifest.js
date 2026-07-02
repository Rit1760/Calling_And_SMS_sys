export default function manifest() {
  return {
    name: 'ServiceDesk Pro — Service Call Centre Management',
    short_name: 'ServiceDesk Pro',
    description: 'Enterprise Service Call Centre Management System for manufacturing operations.',
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#f6f7f9',
    theme_color: '#2563eb',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
