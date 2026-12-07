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
        source: '/admin/newsletter',
        destination: '/admin/sekvencie',
        permanent: false,
      },
      {
        source: '/admin/newsletter/kontakty',
        destination: '/admin/kontakty',
        permanent: false,
      },
      {
        source: '/admin/newsletter/odberatelia',
        destination: '/admin/kontakty?tab=subscribers',
        permanent: false,
      },
      {
        source: '/admin/newsletter/tyzdenne',
        destination: '/admin/poslat',
        permanent: false,
      },
      {
        source: '/admin/newsletter/historia',
        destination: '/admin/poslat?view=historia',
        permanent: false,
      },
      {
        source: '/admin/odberatelia',
        destination: '/admin/kontakty?tab=subscribers',
        permanent: false,
      },
      {
        source: '/admin/kviz',
        destination: '/admin/kontakty?tab=quiz',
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
