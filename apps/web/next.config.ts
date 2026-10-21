import type { NextConfig } from "next";
const config: NextConfig = { transpilePackages: ["@bbk/shared"], experimental: { cpus: 2 } };
export default config;
