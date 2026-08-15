import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	// NextAuth requires API routes — static export is disabled.
	trailingSlash: true,

	images: {
		unoptimized: true,
	},
};

export default nextConfig;
