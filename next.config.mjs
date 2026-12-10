/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  allowedDevOrigins: ['*.run.app'],
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'negaresh-yar.ir',
          },
        ],
        destination: 'https://www.negaresh-yar.ir/:path*',
        statusCode: 301,
      },
      // Legacy URLs confirmed as 404; send them to the closest live, relevant page.
      { source: '/online-cafe', destination: '/services/online-cafe', statusCode: 301 },
      { source: '/services/legal-petition', destination: '/services/petition-writing', statusCode: 301 },
      { source: '/services/diya-claim', destination: '/calculators/diya', statusCode: 301 },
      { source: '/services/settlement-agreement', destination: '/services/contract-drafting', statusCode: 301 },
      { source: '/samples/insolvency.ts', destination: '/samples/insolvency', statusCode: 301 },
      { source: '/samples/claim-security-attachment-request', destination: '/samples/provisional-attachment-petition', statusCode: 301 },
      { source: '/samples/judgment-debt-insolvency-petition', destination: '/samples/insolvency', statusCode: 301 },
      { source: '/samples/plaintiff-satisfaction-declaration', destination: '/samples/civil-settlement-compromise-contract', statusCode: 301 },
      { source: '/samples/settlement-report-court-request', destination: '/samples/civil-settlement-compromise-contract', statusCode: 301 },
      { source: '/samples/inheritance-division-estate-sale', destination: '/samples/inheritance-certificate-petition', statusCode: 301 },
      {
        source: '/legal-ai',
        destination: '/ai-interpreter',
        statusCode: 301,
      },
      {
        source: '/knowledge/how-to-buy-car-and-property-from-court-auction',
        destination: '/knowledge/government-auction-guide',
        statusCode: 301,
      },
      {
        source: '/knowledge/how-to-buy-car-and-property-from-court-auction/:path*',
        destination: '/knowledge/government-auction-guide',
        statusCode: 301,
      },
      {
        source: '/knowledge/sabt-nam-site-mazaiede-dolat-ghove-ghazaiye',
        destination: '/knowledge/government-auction-guide',
        statusCode: 301,
      },
      {
        source: '/knowledge/setad-auction-registration',
        destination: '/knowledge/government-auction-guide',
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, nocache',
          },
        ],
      },
      {
        source: '/admin',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, nocache',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
