import { PatchKey } from "../../common/types";
import { _style_shell } from "../dom";
import { installSetupEntry } from "./setup-entry";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.StyleShell]: string[];
  }
}

// A created scope's `<style>` tags take their shell rule and the page's nonce in its
// setup, before they connect, as a client render's setup gives them.
installSetupEntry(PatchKey.StyleShell, (scope, _accessor, accessors) => {
  for (const accessor of accessors) _style_shell(scope, accessor);
});
