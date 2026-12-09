const { withPlausibleProxy } = require('next-plausible')

module.exports = withPlausibleProxy()({
  // Next 16 changed these image optimizer defaults; keep the Next 15 values so
  // /_next/image serves and caches exactly as before (e.g. a replaced portrait
  // is picked up after 60 s, not 4 h).
  images: {
    minimumCacheTTL: 60,
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Next 16 rejects query strings on local image URLs unless allowed here.
    localPatterns: [{ pathname: '**' }],
  },
  // Next 16 `next dev` would otherwise create/update a managed AGENTS.md in the
  // project root; keep the checkout clean as it was on Next 15.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  webpack: function (config) {
    config.module.rules.push({
      test: /\.md$/,
      use: 'raw-loader',
    })
    return config
  },
  async redirects() {
    return [
      {
        source: '/blog/:year/:month/:slug',
        destination: '/blog/:slug',
        permanent: true,
      },
    ]
  },
})
