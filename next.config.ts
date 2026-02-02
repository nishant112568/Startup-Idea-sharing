import { withSentryConfig } from '@sentry/nextjs'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*',
      },
    ],
  },

  devIndicators: {
    appIsrStatus: true,
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
}

export default withSentryConfig(nextConfig, {
  org: 'manas-kr',
  project: 'javascript-nextjs',

  silent: !process.env.CI,
  widenClientFileUpload: true,

  reactComponentAnnotation: {
    enabled: true,
  },

  hideSourceMaps: true,
  disableLogger: true,
  automaticVercelMonitors: true,
})
