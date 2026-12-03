import type { Plugin } from "rolldown";

/**
 * Strips debug-only code from the production build: resolves `.debug` imports to their non-debug
 * counterparts, and drops each re-export named `_debug_…`.
 */
export default function debugPlugin(): Plugin {
  return {
    name: "debug",
    resolveId: {
      filter: { id: { include: /^\..*\.debug$/ } },
      handler(id, importer, opts) {
        return this.resolve(id.replace(/\.debug$/, ""), importer, opts);
      },
    },
    transform: {
      filter: { code: { include: /export\s*\{[^}]*\b_debug_/ } },
      handler(code, _id, meta) {
        const s = meta.magicString!;
        for (const node of this.parse(code, { lang: "ts" }).body) {
          if (node.type === "ExportNamedDeclaration" && node.source) {
            const kept = node.specifiers.filter(
              ({ exported }) =>
                exported.type !== "Identifier" ||
                !exported.name.startsWith("_debug_"),
            );
            if (kept.length < node.specifiers.length) {
              s.overwrite(
                node.start,
                node.end,
                kept.length
                  ? `export { ${kept.map((spec) => code.slice(spec.start, spec.end)).join(", ")} } from ${JSON.stringify(node.source.value)};`
                  : "",
              );
            }
          }
        }
        return { code: s };
      },
    },
  };
}
