import path from 'path';
import { fileURLToPath } from 'url';
const root = path.dirname(fileURLToPath(import.meta.url));
/** @type {import('next').NextConfig} */
export default {
  experimental: { serverActions: { bodySizeLimit: '4mb' } },
  webpack(config) {
    config.resolve.alias['@'] = path.join(root, 'src');
    return config;
  },
};
