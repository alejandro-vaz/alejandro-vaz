import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "ts", "tsx"],
};

const withMDX = createMDX({
  extension: /\.md$/,
});

export default withMDX(nextConfig);
