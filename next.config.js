import path from 'path';
import { fileURLToPath } from 'url';

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  // Preserve path aliases from Vite config
  webpack: (config, { dir }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(dir, './src'),
      '@components': path.resolve(dir, './src/components'),
      '@features': path.resolve(dir, './src/features'),
      '@hooks': path.resolve(dir, './src/hooks'),
      '@services': path.resolve(dir, './src/services'),
      '@stores': path.resolve(dir, './src/stores'),
      '@types': path.resolve(dir, './src/types'),
      '@utils': path.resolve(dir, './src/utils'),
      '@plugins': path.resolve(dir, './src/plugins'),
    };
    return config;
  },
};

export default nextConfig;

