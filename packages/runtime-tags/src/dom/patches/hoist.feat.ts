import { RendererProp } from "../../common/types";
import { installShellScopes } from "./shells";

// A shell's walks end with the set its scopes join in their owner (`=accessor`), unless the
// bundle registers its content, which `_content` already gave it.
installShellScopes((parts, registered) => {
  const [walks, scopesAccessor] = parts[1].split("=");
  parts[1] = walks;
  return [
    ...parts,
    0,
    registered && !registered[RendererProp.Clone]
      ? registered()[RendererProp.Accessor]
      : scopesAccessor,
  ];
});
