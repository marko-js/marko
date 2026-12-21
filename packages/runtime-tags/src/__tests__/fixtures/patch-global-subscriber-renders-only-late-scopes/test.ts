import type { TestConfig } from "../../main.test";

const page = (label: string, show: boolean) => ({
  show,
  $global: {
    label,
    brand: label.toUpperCase(),
    serializedGlobals: ["label", "brand"],
  },
});

// A `$global` subscriber renders on the client only where a patch changed what it read:
// not as the document resumes, nor in a scope the flush creates (and so rendered). The
// `brand` text shares its id with the effect beside it, the `label` text has its own.
export const config: TestConfig = {
  patches: true,
  steps: [page("a", false), page("b", true), page("c", true)],
};
