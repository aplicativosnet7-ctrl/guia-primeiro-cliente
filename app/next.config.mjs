
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* Configurações compatíveis com Cloudflare Workers */
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();
