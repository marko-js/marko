import { PatchKey } from "../../common/types";
import { _attr_nonce } from "../dom";
import { installSetupEntry } from "./setup-entry";

declare module "./apply" {
  interface PatchValues {
    [PatchKey.Nonce]: string[];
  }
}

// A created scope's `<script>`s and `<style>`s take the page's nonce in its setup,
// before they connect, as a client render's setup gives it.
installSetupEntry(PatchKey.Nonce, (scope, _accessor, accessors) => {
  for (const accessor of accessors) _attr_nonce(scope, accessor);
});
