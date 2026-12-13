/** @type {import('next').NextConfig} */
// Export statique : déployable sur GitHub Pages, Vercel, Netlify, Cloudflare Pages…
// Pour un sous-dossier (GitHub Pages) : NEXT_PUBLIC_BASE_PATH=/nour
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};
export default nextConfig;
