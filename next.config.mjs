// /** @type {import('next').NextConfig} */

// const nextConfig = {
//   images: {
//     unoptimized: true,
//   },
// }

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

export default withNextIntl({
  reactStrictMode: true
});
// const nextConfig = {
//   reactStrictMode: true
//   i18n: {
//     locales: ['en', 'fa'],
//     defaultLocale: 'en',
//   }
// };

// export default withNextIntl(nextConfig);



// export default nextConfig

// import bundleAnalyzer from '@next/bundle-analyzer';
// import createNextIntlPlugin from 'next-intl/plugin';

// const withNextIntl = createNextIntlPlugin();

// const withBundleAnalyzer = bundleAnalyzer({
//   enabled: process.env.ANALYZE === 'true',
// });

// const config = {
//   // pageExtensions: ['api.ts', 'page.tsx'],
//   swcMinify: true,
//   reactStrictMode: true,
//   images: { unoptimized: true },
//   compiler: {
//     styledComponents: true,
//   },
//   // publicRuntimeConfig: {
//   //   socketURL: process.env.SOCKET_URL,
//   // },
//   output: 'standalone',
// };

// export default withNextIntl(withBundleAnalyzer(config));
