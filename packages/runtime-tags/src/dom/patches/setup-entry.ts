import { PatchKey } from "../../common/types";
import { type Patcher, patchers } from "./apply";

// Set by the features whose patchers a shell's setup entries run: unset,
// `patches/shells`' `key=…` parse folds away.
export let setupEntries: unknown;
export const installSetupEntry = <
  K extends
    | typeof PatchKey.AwaitBody
    | typeof PatchKey.TryBody
    | typeof PatchKey.Nonce
    | typeof PatchKey.StyleShell,
>(
  key: K,
  patcher: Patcher<K>,
) => (setupEntries = patchers[key] = patcher as (typeof patchers)[K]);
