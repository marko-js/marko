import { DEFAULT_RENDER_ID, DEFAULT_RUNTIME_ID } from "../common/meta";
import {
  AccessorProp,
  type BranchScope,
  type MountedTemplate,
  RendererProp,
  type Scope,
  type Template,
  type TemplateInput,
} from "../common/types";
import { prepareEffects, runEffects } from "./queue";
import { _content, createBranch, type Renderer } from "./renderer";
import { _resumed } from "./resume";
import { insertBranchBefore, removeAndDestroyBranch } from "./scope";
import { sharedChildren } from "./shared";
import { _var_change, type Signal } from "./signals";

export const _template = (
  id: string,
  template: string | 0,
  walks?: string | 0,
  setup?: ((scope: Scope) => void) | 0,
  inputSignal?: Signal<unknown>,
): Template => {
  const renderer = _content(
    id,
    template,
    walks,
    setup,
    inputSignal,
  )() as unknown as Template;
  renderer.mount = mount;
  (renderer as any)._ = renderer; // This is added exclusively for the compat layer and also to differentiate a Template from a Renderer
  if (MARKO_DEBUG) {
    renderer.render = (_) => {
      throw new Error(
        `render() is not implemented for the DOM compilation of a Marko template`,
      );
    };
  }

  return (_resumed[id] = renderer);
};

function mount(
  this: Template & Renderer,
  input: TemplateInput = {},
  reference: Node,
  position?: InsertPosition,
): MountedTemplate {
  let branch!: BranchScope;
  let parentNode = reference as ParentNode;
  let nextSibling: Node | null = null;
  let { $global } = input;
  if ($global) {
    ({ $global, ...input } = input);
    $global = {
      runtimeId: DEFAULT_RUNTIME_ID,
      renderId: DEFAULT_RENDER_ID,
      ...$global,
    };

    if (MARKO_DEBUG) {
      if (!String($global.runtimeId).match(/^[_a-z][_a-z0-9]*$/i)) {
        throw new Error(
          `Invalid runtimeId: "${$global.runtimeId}". The runtimeId must start with a letter or underscore and only contain letters, numbers, and underscores.`,
        );
      }

      if (!String($global.renderId).match(/^[_a-z][_a-z0-9]*$/i)) {
        throw new Error(
          `Invalid renderId: "${$global.renderId}". The renderId must start with a letter or underscore and only contain letters, numbers, and underscores.`,
        );
      }
    }
  } else {
    $global = {
      runtimeId: DEFAULT_RUNTIME_ID,
      renderId: DEFAULT_RENDER_ID,
    };
  }
  /*
    <!-- beforebegin -->
    <reference>
      <!-- afterbegin -->
      foo
      <!-- beforeend --> // default
    </reference>
    <!-- afterend -->
  */
  switch (position) {
    case "beforebegin":
      parentNode = reference.parentNode!;
      nextSibling = reference;
      break;
    case "afterbegin":
      nextSibling = reference.firstChild;
      break;
    case "afterend":
      parentNode = reference.parentNode!;
      nextSibling = reference.nextSibling;
      break;
  }

  let curValue: unknown;
  // Setup may append portal children to the mount parent. Keep the
  // original insertion point so those children follow the app as on SSR.
  const last = sharedChildren && !nextSibling && parentNode.lastChild;
  const args = this[RendererProp.Params];
  const effects = prepareEffects((_?: never) => {
    branch = createBranch(
      $global as any as Scope[typeof AccessorProp.Global],
      this,
      undefined,
      parentNode,
    );

    branch[AccessorProp.TagVariable] = (newValue: unknown) =>
      (curValue = newValue);
    this[RendererProp.Setup]?.(branch);
    args?.(branch, input);
  });

  if (sharedChildren && !nextSibling)
    nextSibling = last ? last.nextSibling : parentNode.firstChild;
  insertBranchBefore(branch, parentNode, nextSibling);
  runEffects(effects);

  return {
    get value() {
      return curValue;
    },
    set value(newValue) {
      _var_change(branch, newValue);
    },
    update(newInput: TemplateInput = {}) {
      if (args) {
        // The branch's global is fixed at mount, so this one is dropped rather
        // than reaching the input signal as an ordinary property.
        if (newInput.$global) ({ $global, ...newInput } = newInput);
        runEffects(prepareEffects((_?: never) => args(branch, newInput)));
      }
    },
    destroy() {
      removeAndDestroyBranch(branch);
    },
  };
}
