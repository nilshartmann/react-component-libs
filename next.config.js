/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  // generates animations/index.html, so that any static file server finds it
  trailingSlash: true,
};

module.exports = nextConfig;
