// /** @type {import('next').NextConfig} */
// const nextConfig = {}

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  // archived portfolio (v2): keep live, keep out of search results
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "stephen-adeniji.netlify.app",
        // https://stephen-adeniji.vercel.app/
        port: "",
        pathname: "/images/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        // https://res.cloudinary.com/stephen1407/image/upload/v1709501393/iPhone-12-Mini-news-blog-website01.netlify.app_eolegx.png
        port: "",
        pathname: "/stephen1407/image/**",
      },
    ],
  },
};

module.exports = nextConfig;
