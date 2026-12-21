import { _try } from "../control-flow";
import { _content } from "../renderer";

// The shell uses the body's markup and walks with the setup supplied by the patch.
export function _try_resume(id: string, ...args: Parameters<typeof _try>) {
  _content(id, args[1], args[2]);
  return _try(...args);
}
