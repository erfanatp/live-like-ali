const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  basePath,
  ...((process.env.GITHUB_PAGES === "true" || basePath) ? {
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
  } : {
    cacheComponents: true,
    partialPrefetching: true,
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
