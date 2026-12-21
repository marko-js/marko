// Data alone: each hook is named by its module under `core/`, which the translator's `load`
// gives on first use.
export default {
  taglibId: "marko-core",
  migrate: "migrate",
  "<import>": {
    "node-factory": "parse-import",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<export>": {
    "node-factory": "parse-export",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<client>": {
    "node-factory": "parse-client",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<server>": {
    "node-factory": "parse-server",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<class>": {
    "node-factory": "parse-class",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<static>": {
    "node-factory": "parse-static",
    "parse-options": {
      statement: true,
      rawOpenTag: true,
    },
  },
  "<style>": {
    transformer: "transform-style",
    "parse-options": {
      text: true,
      rawOpenTag: true,
      preserveWhitespace: true,
    },
  },
  "<macro>": {
    "node-factory": "macro/parse",
    "code-generator": "macro/translate",
  },
  "<include-text>": {
    "code-generator": "translate-include-content",
  },
  "<include-html>": {
    "code-generator": "translate-include-content",
  },
  "<if>": {
    "parse-options": { controlFlow: true },
    "code-generator": "conditional/translate-if",
  },
  "<else-if>": {
    "parse-options": { controlFlow: true },
    "code-generator": "conditional/translate-else-if",
  },
  "<else>": {
    "parse-options": { controlFlow: true },
    "code-generator": "conditional/translate-else",
  },
  "<for>": {
    "parse-options": { controlFlow: true },
    "code-generator": "translate-for",
  },
  "<while>": {
    "parse-options": { controlFlow: true },
    "code-generator": "translate-while",
  },
  "<html-comment>": {
    "code-generator": "translate-html-comment",
    "parse-options": {
      text: true,
    },
  },
  "<_preserve>": {
    renderer: "marko/src/core-tags/components/preserve-tag.js",
  },
  "<init-components>": {
    "code-generator": "translate-server-only",
    renderer: "marko/src/core-tags/components/init-components-tag.js",
  },
  "<_preferred-script-location>": {
    "code-generator": "translate-server-only",
    renderer: "marko/src/core-tags/components/preferred-script-location-tag.js",
  },
  "<await>": {
    renderer: "marko/src/core-tags/core/await/renderer.js",
    types: "marko/src/core-tags/core/await/index.d.marko",
    "code-generator": "translate-await",
  },
  "<await-reorderer>": {
    "code-generator": "translate-server-only",
    renderer: "marko/src/core-tags/core/await/reorderer-renderer.js",
  },
  "<__flush_here_and_after__>": {
    "code-generator": "translate-server-only",
    renderer: "marko/src/core-tags/core/__flush_here_and_after__.js",
  },
  "<module-code>": {
    "node-factory": "parse-module-code",
    "parse-options": {
      rawOpenTag: true,
    },
  },
  "<script>": {
    types: "marko/src/core-tags/core/script.d.marko",
  },
};
