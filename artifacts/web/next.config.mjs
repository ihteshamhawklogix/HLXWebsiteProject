/** @type {import('next').NextConfig} */

const devOrigins = [];

if (process.env.REPLIT_DEV_DOMAIN) {
  devOrigins.push(process.env.REPLIT_DEV_DOMAIN);
}

if (process.env.REPLIT_DOMAINS) {
  for (const domain of process.env.REPLIT_DOMAINS.split(",")) {
    const trimmed = domain.trim();
    if (trimmed) devOrigins.push(trimmed);
  }
}

const nextConfig = {
  // The preview pane is a proxied iframe served from a different origin,
  // so dev requests must be explicitly allowed.
  allowedDevOrigins: devOrigins,
};

export default nextConfig;
