import { withPatchRoot } from "./resume";

export * from "../dom";
export const init = /* @__PURE__ */ withPatchRoot();
export { patch } from "./patches/apply";
// Main's helpers, as a patch build runs them: each also takes what a flush names.
export { _load_signal, ready } from "./patches/load";
// A global return registers only where client setup uses the variable signal.
export { _var_resume as _var_from_global } from "./resume";
// Patch-only.
export {
  _bind_global,
  _fill_global,
  _fill_global as _fill_global_resume,
  _fill_global_for,
  _global_or,
  _global_path,
} from "./patches/global";
export { _load_lazy } from "./patches/load";
export {
  _closure_get_setup,
  _fill,
  _fill as _fill_resume,
  _fill_let_change,
  _fill_let_change as _fill_let_change_resume,
  _filled_id,
  _or_setup,
  _script_patch,
} from "./patches/signals";
// A filled `<let>`'s own signal, which goes with its fill (`_let` alone stays).
export { _let as _fill_let } from "./signals";
export { _try_resume } from "./patches/try";
