export const DEFAULT_RUNTIME_ID = "M";
export const DEFAULT_RENDER_ID = "_";
// A render's first scope id: the page root, where every patch tree is rooted.
export const ROOT_SCOPE_ID = 1;

// A shell and its client renderer can register under the same content id.
export const SHELL_REGISTER_PREFIX = "=";

// Runtime-owned register ids start with `_`: `encodeTemplateId` never emits
// it first, so they cannot collide with a template's optimized id.
export const DOCUMENT_SETUP_ID = "_";
export const DYNAMIC_TAG_SCRIPT_REGISTER_ID = MARKO_DEBUG
  ? "_dynamicTagScript"
  : "_d";

// A prefix for an id per tag accessor: `-` starts no template id and no other
// runtime id, so one char stays unique once the accessor follows it.
export const DYNAMIC_TAG_VAR_REGISTER_ID = MARKO_DEBUG ? "_dynamicTagVar" : "-";

export const PLACEHOLDER_DISMISS_REGISTER_ID = MARKO_DEBUG
  ? "_placeholderDismiss"
  : "_f";

// A closure subscriber's join registers under this and its resume id. A debug id starts with
// its template's path, which may start with `_` but never holds `,`.
export const JOIN_REGISTER_PREFIX = MARKO_DEBUG ? "join," : "_";
