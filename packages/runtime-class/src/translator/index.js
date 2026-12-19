import markoPkg from "marko/package.json" with { type: "json" };

// Data alone, so looking tags up loads none of what compiles: `load` gives that on first use.
export { load } from "./compile-ref";

export const version = markoPkg.version;
export const tagDiscoveryDirs = ["components"];
// Its taglibs declare attributes, nested tags and renderers, and its tag folders
// take renderers, hook files and older template names.
export const classTaglibs = true;
export { optionalTaglibs, default as taglibs } from "./taglib";

export const preferAPI = "class";

export function getRuntimeEntryFiles(output, optimize) {
  const base = `marko/${optimize ? "dist" : "src"}/`;

  return [
    `${base}runtime/components/index.js`,
    `${base}runtime/components/defineComponent.js`,
    `${base}runtime/components/registry.js`,
    `${base}runtime/components/attach-detach.js`,
    `${base}runtime/helpers/class-value.js`,
    `${base}runtime/helpers/of-fallback.js`,
    `${base}runtime/helpers/dynamic-tag.js`,
    `${base}runtime/helpers/attr-tag.js`,
    `${base}runtime/helpers/render-tag.js`,
    `${base}runtime/helpers/style-value.js`,
    `${base}runtime/helpers/to-string.js`,
    `${base}runtime/helpers/empty-component.js`,
    `${base}core-tags/components/preserve-tag.js`,
    ...(output === "html"
      ? [
          `${base}runtime/html/index.js`,
          `${base}runtime/html/hot-reload.js`,
          `${base}runtime/html/helpers/attr.js`,
          `${base}runtime/html/helpers/attrs.js`,
          `${base}runtime/html/helpers/class-attr.js`,
          `${base}runtime/html/helpers/data-marko.js`,
          `${base}runtime/html/helpers/escape-script-placeholder.js`,
          `${base}runtime/html/helpers/escape-style-placeholder.js`,
          `${base}runtime/html/helpers/escape-xml.js`,
          `${base}runtime/html/helpers/merge-attrs.js`,
          `${base}runtime/html/helpers/style-attr.js`,
          `${base}core-tags/components/init-components-tag.js`,
          `${base}core-tags/components/preferred-script-location-tag.js`,
          `${base}core-tags/core/__flush_here_and_after__.js`,
          `${base}core-tags/core/await/renderer.js`,
          `${base}core-tags/core/await/reorderer-renderer.js`,
          `${base}runtime/helpers/skip-serialize.js`,
          `${base}runtime/helpers/tags-compat/html${optimize ? "" : "-debug"}.mjs`,
        ]
      : [
          `${base}runtime/vdom/index.js`,
          `${base}runtime/vdom/hot-reload.js`,
          `${base}runtime/vdom/helpers/attrs.js`,
          `${base}runtime/vdom/helpers/const-element.js`,
          `${base}runtime/helpers/tags-compat/dom${optimize ? "" : "-debug"}.mjs`,
        ]),
  ];
}
