import type { MDXComponents } from "mdx/types";
import Shot from "@/components/Shot";

// Components every MDX file can use without importing them
const components: MDXComponents = {
  Shot,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
