import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const isDesktopExport = process.env.DESKTOP_EXPORT === "true";
const repositoryBasePath = "/my-website";

const nextConfig: NextConfig = {
  ...(isGitHubPages || isDesktopExport
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  ...(isGitHubPages
    ? {
        basePath: repositoryBasePath,
        assetPrefix: repositoryBasePath,
      }
    : {}),
};

export default nextConfig;
