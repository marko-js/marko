/** Whether to optimize by default, from the environment: never in a browser. */
export default function shouldOptimize(): boolean {
  if (typeof process !== "object" || !process.env) return false;
  return process.env.MARKO_DEBUG
    ? process.env.MARKO_DEBUG === "false" || process.env.MARKO_DEBUG === "0"
    : !!process.env.NODE_ENV && process.env.NODE_ENV !== "development";
}
