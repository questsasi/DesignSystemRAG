import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  redirects() {
    return [
      // Show the component demo until the home page has content.
      { source: "/", destination: "/demo", permanent: false },
    ]
  },
}

export default nextConfig
