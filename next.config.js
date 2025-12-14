/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    images: {
        domains: [],
    },

    async rewrites() {
        return {
            beforeFiles: [
                // Subdomain rewrites for naresh.store
                {
                    source: '/',
                    has: [
                        {
                            type: 'host',
                            value: 'app.naresh.store',
                        },
                    ],
                    destination: '/app',
                },
                {
                    source: '/:path*',
                    has: [
                        {
                            type: 'host',
                            value: 'app.naresh.store',
                        },
                    ],
                    destination: '/app/:path*',
                },
                {
                    source: '/',
                    has: [
                        {
                            type: 'host',
                            value: 'pricing.naresh.store',
                        },
                    ],
                    destination: '/pricing',
                },
                {
                    source: '/:path*',
                    has: [
                        {
                            type: 'host',
                            value: 'pricing.naresh.store',
                        },
                    ],
                    destination: '/pricing/:path*',
                },
                {
                    source: '/',
                    has: [
                        {
                            type: 'host',
                            value: 'india.naresh.store',
                        },
                    ],
                    destination: '/india',
                },
                {
                    source: '/:path*',
                    has: [
                        {
                            type: 'host',
                            value: 'india.naresh.store',
                        },
                    ],
                    destination: '/india/:path*',
                },
            ],
        };
    },
}

module.exports = nextConfig
