import { withPatchRoot } from "./resume";

export * from "../dom";
export const init = /* @__PURE__ */ withPatchRoot();
export {
  _action,
  _action_resume,
  _draft,
  _fill_draft,
  _fill_draft_resume,
} from "./patches/action";
export { patch } from "./patches/apply";
// Main's helpers, as a patch build runs them: each also takes what a flush names.
export { _load_signal, ready } from "./patches/load";
export {
  _closure_get,
  _for_closure,
  _for_selector,
  _if_closure,
  _or,
} from "./patches/signals";
// A global return registers only where client setup uses the variable signal.
export { _var_resume as _var_from_global } from "./resume";
// Patch-only.
export {
  _bind_global,
  _bind_global_path,
  _fill_global,
  _fill_global_for,
  _fill_global_path,
  _fill_global_path_for,
  _fill_global_path_script,
  _fill_global_path_script_patch,
  _fill_global_script,
  _fill_global_script_patch,
} from "./patches/global";
export { _load_lazy } from "./patches/load";
export {
  _bind_resume,
  _fill_let,
  _fill_let_change,
  _fill_let_change_resume,
  _fill_let_resume,
  _fill_var_resume,
  _script_patch,
} from "./patches/signals";
export { _try_resume } from "./patches/try";
