/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/newsletter',
        destination: '/zapisky',
        statusCode: 301,
      },
      {
        source: '/admin/kontakty',
        destination: '/admin/newsletter/kontakty',
        permanent: false,
      },
      {
        source: '/admin/odberatelia',
        destination: '/admin/newsletter/kontakty?tab=subscribers',
        permanent: false,
      },
      {
        source: '/admin/kviz',
        destination: '/admin/newsletter/kontakty?tab=quiz',
        permanent: false,
      },
    ]
  },
  async rewrites() {
    return [
      { source: '/vecernik', destination: 'https://vecernik.vercel.app/vecernik' },
      { source: '/vecernik/:path*', destination: 'https://vecernik.vercel.app/vecernik/:path*' },
      { source: '/kompas', destination: 'https://kompas-one.vercel.app/kompas' },
      { source: '/kompas/:path*', destination: 'https://kompas-one.vercel.app/kompas/:path*' },
    ]
  },
}

export default nextConfig
