// Each MDX file in src/content exports a `meta` object next to its content
declare module "*.mdx" {
  export const meta: Record<string, unknown>;
}
