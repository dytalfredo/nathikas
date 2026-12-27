// @ts-check
// Trigger restart for new asset discovery in public folder
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import netlify from "@astrojs/netlify";
import tailwindcss from "@tailwindcss/vite";
import AstroPWA from "@vite-pwa/astro";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: 'https://nathikas.com',
    adapter: netlify(),
    devToolbar: {
        enabled: false
    },
    compressHTML: true,
    build: {
        inlineStylesheets: 'always'
    },
    integrations: [
        react(),
        sitemap({
            filter: (page) => !page.includes('/admin'),
        }),
        AstroPWA({
            registerType: "autoUpdate",
            includeAssets: ["favicon.svg", "robots.txt"],
            manifest: {
                name: "Nathikas",
                short_name: "Nathikas",
                description: "Nathikas - Sabor mexicano que explota",
                theme_color: "#FDF6E3",
                background_color: "#FDF6E3",
                display: "standalone",
                start_url: "/",
                icons: [
                    {
                        src: "/images/logo.webp",
                        sizes: "192x192",
                        type: "image/webp",
                    },
                    {
                        src: "/images/logo.webp",
                        sizes: "512x512",
                        type: "image/webp",
                    },
                    {
                        src: "/images/logo.webp",
                        sizes: "512x512",
                        type: "image/webp",
                        purpose: "any maskable",
                    },
                ],
            },
            workbox: {
                skipWaiting: true,
                clientsClaim: true,
                cleanupOutdatedCaches: true,
                globPatterns: ["**/*.{js,css,ico,svg}"],
                globIgnores: ["**/probar/**", "**/nuevas/**", "**/influencer/**"],
                navigateFallback: null,
                maximumFileSizeToCacheInBytes: 5242880, // 5MB
                runtimeCaching: [
                    {
                        urlPattern: ({ request }) => request.mode === "navigate",
                        handler: "NetworkFirst",
                        options: {
                            cacheName: "nathikas-pages-v3",
                            networkTimeoutSeconds: 4,
                            expiration: {
                                maxEntries: 20,
                                maxAgeSeconds: 60 * 60 * 24,
                            },
                        },
                    },
                    {
                        urlPattern: ({ request }) => request.destination === "image",
                        handler: "CacheFirst",
                        options: {
                            cacheName: "nathikas-images-v3",
                            expiration: {
                                maxEntries: 80,
                                maxAgeSeconds: 60 * 60 * 24 * 365,
                            },
                            cacheableResponse: {
                                statuses: [0, 200],
                            },
                        },
                    },
                ],
            },
        }),
    ],
    vite: {
        // @ts-ignore
        plugins: [tailwindcss()],
        build: {
            minify: true,
            assetsInlineLimit: 11000,
        }
    },
});
