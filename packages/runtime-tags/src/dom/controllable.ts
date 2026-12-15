import {
  assertHandlerIsFunction,
  assertNoValueBindingOnCheckable,
} from "../common/errors";
import { isNotNullishOrFalse } from "../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  AccessorProp,
  ControlledType,
  type Scope,
} from "../common/types";
import { _attr, normalizeAttrValue } from "./dom";
import { delegate } from "./event";
import { pendingEffects, run, runId } from "./queue";
import { resolveCursorPosition } from "./resolve-cursor-position";
import { isResuming } from "./resume";

let inputType = "";
// Set while a navigation resets the form it submitted (`resetSubmitted`): each
// controlled field takes what it shows as its default, so the reset leaves it.
let keepControlled: void | 1;
let runResetAct: undefined | ((changes: (() => void)[]) => void);

export function _attr_input_checked_default(
  scope: Scope,
  nodeAccessor: Accessor,
  checked: boolean,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  const normalizedChecked = isNotNullishOrFalse(checked);
  if (el.defaultChecked !== normalizedChecked) {
    const restoreValue =
      scope[AccessorProp.Gen] < runId ? el.checked : normalizedChecked;
    el.defaultChecked = normalizedChecked;
    if (restoreValue !== normalizedChecked) {
      el.checked = restoreValue;
    }
  }
}
/** Filled by the `controllable-*.feat` modules a compiled page imports, so a
 * page carries only the control kinds its tags can be (`_attrs_script`
 * resolves the kind at run time). */
export const controllableScripts: {
  [T in ControlledType]?: (scope: Scope, nodeAccessor: Accessor) => void;
} = {};

/** The render pass equivalent, for a tag whose name is only known at run time;
 * a statically named tag passes its helper to `_attrs` instead. */
export const controllableSpreadHelpers: {
  [tagName: string]: ControllableSpreadHelper;
} = {};

export type ControllableSpreadHelper = (
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
) => RegExp | void;

export function _attr_input_checked(
  scope: Scope,
  nodeAccessor: Accessor,
  checked: unknown,
  checkedChange: unknown,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  const normalizedChecked = isNotNullishOrFalse(checked);
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("checkedChange", checkedChange);
  }
  scope[AccessorPrefix.ControlledHandler + nodeAccessor] = checkedChange;
  scope[AccessorPrefix.ControlledType + nodeAccessor] = checkedChange
    ? ControlledType.InputChecked
    : ControlledType.None;

  if (checkedChange && scope[AccessorProp.Gen] < runId) {
    el.checked = normalizedChecked;
  } else {
    _attr_input_checked_default(scope, nodeAccessor, normalizedChecked);
  }
}
export function _attr_input_checked_script(
  scope: Scope,
  nodeAccessor: Accessor,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  syncControllableFormInput(el, hasCheckboxChanged, (_) => {
    const checkedChange = scope[
      AccessorPrefix.ControlledHandler + nodeAccessor
    ] as undefined | ((value: unknown) => unknown);
    if (keepControlled) {
      if (checkedChange) el.defaultChecked = el.checked;
    } else if (checkedChange) {
      const newValue = el.checked;
      el.checked = !newValue;
      checkedChange(newValue);
      run();
    }
  });
}

export function _attr_input_checkedValue_default(
  scope: Scope,
  nodeAccessor: Accessor,
  checkedValue: unknown,
  value: unknown,
) {
  const multiple = Array.isArray(checkedValue);
  const normalizedValue = normalizeStrProp(value);
  const normalizedCheckedValue = multiple
    ? checkedValue.map(normalizeStrProp)
    : normalizeStrProp(checkedValue);

  _attr(scope[nodeAccessor] as HTMLInputElement, "value", value);
  _attr_input_checked_default(
    scope,
    nodeAccessor,
    multiple
      ? normalizedCheckedValue.includes(normalizedValue)
      : normalizedValue === normalizedCheckedValue,
  );
}
export function _attr_input_checkedValue(
  scope: Scope,
  nodeAccessor: Accessor,
  checkedValue: unknown,
  checkedValueChange: unknown,
  value: unknown,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  const multiple = Array.isArray(checkedValue);
  const normalizedCheckedValue = (scope[
    AccessorPrefix.ControlledValue + nodeAccessor
  ] = multiple
    ? checkedValue.map(normalizeStrProp)
    : normalizeStrProp(checkedValue));
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("checkedValueChange", checkedValueChange);
  }
  scope[AccessorPrefix.ControlledHandler + nodeAccessor] = checkedValueChange;
  scope[AccessorPrefix.ControlledType + nodeAccessor] = checkedValueChange
    ? ControlledType.InputCheckedValue
    : ControlledType.None;

  if (checkedValueChange && scope[AccessorProp.Gen] < runId) {
    el.checked = multiple
      ? normalizedCheckedValue.includes(normalizeStrProp(value))
      : normalizeStrProp(value) === normalizedCheckedValue;
    _attr(el, "value", value);
  } else {
    _attr_input_checkedValue_default(scope, nodeAccessor, checkedValue, value);
  }
}
export function _attr_input_checkedValue_script(
  scope: Scope,
  nodeAccessor: Accessor,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  // Rebuilt from the checked inputs, so a bound array holds only rendered values.
  if (isResuming && el.defaultChecked) {
    if (scope[AccessorPrefix.ControlledValue + nodeAccessor]) {
      (scope[AccessorPrefix.ControlledValue + nodeAccessor] as string[]).push(
        el.value,
      );
    } else {
      scope[AccessorPrefix.ControlledValue + nodeAccessor] = el.value;
    }
  }

  syncControllableFormInput(el, hasCheckboxChanged, (_) => {
    const checkedValueChange = scope[
      AccessorPrefix.ControlledHandler + nodeAccessor
    ] as undefined | ((value: unknown) => unknown);
    if (keepControlled) {
      if (checkedValueChange) el.defaultChecked = el.checked;
    } else if (checkedValueChange) {
      const controlledValueKey = AccessorPrefix.ControlledValue + nodeAccessor;
      const oldValue = scope[controlledValueKey];
      let newValue = Array.isArray(oldValue)
        ? updateList(oldValue, el.value, el.checked)
        : el.checked
          ? el.value
          : undefined;

      if (el.name && el.type[0] === "r") {
        for (const radio of document.querySelectorAll<HTMLInputElement>(
          `[type=radio][name=${CSS.escape(el.name)}]`,
        )) {
          if (radio.form === el.form) {
            // `newValue` is only undefined here when the firing radio is being
            // unchecked (a form reset); adopt the group's reset-restored default
            // instead of dropping the value.
            if (newValue == null && radio.defaultChecked)
              newValue = radio.value;
            // A member whose controlled slot was never written (a non-default
            // member on a pristine resume) reverts to its SSR default.
            radio.checked = Array.isArray(oldValue)
              ? oldValue.includes(radio.value)
              : controlledValueKey in scope
                ? oldValue === radio.value
                : radio.defaultChecked;
          }
        }
      } else {
        el.checked = !el.checked;
      }
      checkedValueChange(newValue);
      run();
    }
  });
}

export function _attr_input_value_default(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  // Kept inline (byte-identical to `normalizeStrProp`, defined below) rather than
  // calling it, so the common value path doesn't pull that helper into value-only bundles.
  const normalizedValue = normalizeAttrValue(value) || "";
  if (el.defaultValue !== normalizedValue) {
    const restoreValue =
      scope[AccessorProp.Gen] < runId ? el.value : normalizedValue;
    el.defaultValue = normalizedValue;
    setInputValue(el, restoreValue);
  }
}
export function _attr_input_value_dynamic_default(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  // Attribute-backed value types: button, checkbox, hidden, image, radio, reset, submit.
  if (/i[ot]|e[cns]|^[bi]/.test(el.type)) {
    _attr(el, "value", value);
  } else {
    _attr_input_value_default(scope, nodeAccessor, value);
  }
}
export function _attr_input_value(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  setDefault = _attr_input_value_default,
) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  const normalizedValue = normalizeAttrValue(value) || "";
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("valueChange", valueChange);
    assertNoValueBindingOnCheckable(el.type, valueChange);
  }
  scope[AccessorPrefix.ControlledHandler + nodeAccessor] = valueChange;
  scope[AccessorPrefix.ControlledValue + nodeAccessor] = normalizedValue;
  scope[AccessorPrefix.ControlledType + nodeAccessor] = valueChange
    ? ControlledType.InputValue
    : ControlledType.None;

  if (valueChange && scope[AccessorProp.Gen] < runId) {
    setInputValue(el, normalizedValue);
  } else {
    // The raw value, so attribute-backed defaults drop the attribute for nullish
    // or false values like the server does; `_attr_input_value_default` re-normalizes.
    setDefault(scope, nodeAccessor, value);
  }
}
export function _attr_input_value_attribute_default(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
) {
  _attr(scope[nodeAccessor] as HTMLInputElement, "value", value);
}
export function _attr_input_value_script(scope: Scope, nodeAccessor: Accessor) {
  const el = scope[nodeAccessor] as HTMLInputElement;
  if (MARKO_DEBUG) {
    assertNoValueBindingOnCheckable(
      el.type,
      scope[AccessorPrefix.ControlledHandler + nodeAccessor],
    );
  }
  if (isResuming) {
    scope[AccessorPrefix.ControlledValue + nodeAccessor] = el.defaultValue;
  }
  syncControllableFormInput(el, hasValueChanged, (ev?: Event) => {
    const valueChange = scope[
      AccessorPrefix.ControlledHandler + nodeAccessor
    ] as undefined | ((value: unknown) => unknown);
    if (keepControlled) {
      if (valueChange) el.defaultValue = el.value;
    } else if (valueChange) {
      inputType = (ev as InputEvent)?.inputType;
      valueChange(el.value);
      run();
      setInputValue(el, scope[AccessorPrefix.ControlledValue + nodeAccessor]);
      inputType = "";
    }
  });
}
function setInputValue(el: HTMLInputElement, value: string) {
  if (el.value !== value) {
    const updatedPosition = resolveCursorPosition(
      inputType,
      document.activeElement === el && el.selectionStart,
      el.value,
      (el.value = value),
    );
    if (~updatedPosition) {
      el.setSelectionRange(updatedPosition, updatedPosition);
    }
  }
}

export function _attr_select_value_default(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
) {
  let restoreValue: undefined | string | string[];
  const el = scope[nodeAccessor] as HTMLSelectElement;
  const live = scope[AccessorProp.Gen] < runId;
  const multiple = Array.isArray(value);
  const normalizedValue = multiple
    ? value.map(normalizeStrProp)
    : normalizeStrProp(value);

  pendingEffects.unshift((_: Scope) => {
    for (const opt of el.options) {
      const selected = multiple
        ? normalizedValue.includes(opt.value)
        : opt.value === normalizedValue;
      if (opt.defaultSelected !== selected) {
        if (live) {
          restoreValue ??= getSelectValue(el, multiple);
        }
        opt.defaultSelected = selected;
      }
    }

    if (restoreValue != null) {
      setSelectValue(el, restoreValue, multiple);
    }
  }, scope);
}
export function _attr_select_value(
  scope: Scope,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
) {
  const el = scope[nodeAccessor] as HTMLSelectElement;
  const existing = scope[AccessorProp.Gen] < runId;
  const multiple = Array.isArray(value);
  const normalizedValue = (scope[
    AccessorPrefix.ControlledValue + nodeAccessor
  ] = multiple ? value.map(normalizeStrProp) : normalizeStrProp(value));
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("valueChange", valueChange);
  }
  scope[AccessorPrefix.ControlledHandler + nodeAccessor] = valueChange;
  scope[AccessorPrefix.ControlledType + nodeAccessor] = valueChange
    ? ControlledType.SelectValue
    : ControlledType.None;

  if (MARKO_DEBUG && valueChange) {
    pendingEffects.unshift(
      (_: Scope) => assertSelectValueMatchesOption(el, normalizedValue, value),
      scope,
    );
  }

  if (valueChange && existing) {
    pendingEffects.unshift(
      (_: Scope) => setSelectValue(el, normalizedValue, multiple),
      scope,
    );
  } else {
    _attr_select_value_default(scope, nodeAccessor, normalizedValue);
  }
}
export function _attr_select_value_script(
  scope: Scope,
  nodeAccessor: Accessor,
) {
  const el = scope[nodeAccessor] as HTMLSelectElement;
  const onChange = (_?: Event) => {
    const valueChange = scope[
      AccessorPrefix.ControlledHandler + nodeAccessor
    ] as undefined | ((value: unknown) => unknown);
    if (keepControlled) {
      if (valueChange) {
        for (const opt of el.options) opt.defaultSelected = opt.selected;
      }
    } else if (valueChange) {
      const oldValue = scope[AccessorPrefix.ControlledValue + nodeAccessor] as
        | string
        | string[];
      const multiple = Array.isArray(oldValue);
      const newValue = getSelectValue(el, multiple);
      setSelectValue(el, oldValue, multiple);
      valueChange(newValue);
      run();
    }
  };

  // Rebuilt from the selected options, so a bound value holds only rendered ones.
  if (isResuming) {
    if (el.multiple) {
      scope[AccessorPrefix.ControlledValue + nodeAccessor] = [];
      for (const opt of el.options) {
        if (opt.defaultSelected) {
          scope[AccessorPrefix.ControlledValue + nodeAccessor].push(opt.value);
        }
      }
    } else {
      scope[AccessorPrefix.ControlledValue + nodeAccessor] = "";
      for (const opt of el.options) {
        if (opt.defaultSelected) {
          scope[AccessorPrefix.ControlledValue + nodeAccessor] = opt.value;
          break;
        }
      }
    }
  }

  syncControllableFormInput(el, hasSelectChanged, onChange);
  // Fires only for external mutations (Marko renders reconcile first);
  // reporting those after `onChange` restores the value is deliberate.
  observeControlled(
    scope,
    nodeAccessor,
    { childList: true, subtree: true },
    (_) => {
      const value = scope[AccessorPrefix.ControlledValue + nodeAccessor];
      if (
        Array.isArray(value)
          ? value.length !== el.selectedOptions.length ||
            // Order-independent: the controlled order may differ from document
            // order, which must not count as a change (values are normalized strings).
            value.some((_, i) => !value.includes(el.selectedOptions[i].value))
          : el.value !== value
      ) {
        onChange();
      }
    },
  );
}
function setSelectValue(
  el: HTMLSelectElement,
  value: string | string[],
  multiple: boolean,
) {
  if (multiple) {
    for (const opt of el.options) {
      opt.selected = value.includes(opt.value);
    }
  } else {
    el.value = value as string;
  }
}
function getSelectValue(el: HTMLSelectElement, multiple: boolean) {
  return multiple
    ? Array.from(el.selectedOptions, (opt) => opt.value)
    : el.value;
}
function assertSelectValueMatchesOption(
  el: HTMLSelectElement,
  normalizedValue: string | string[],
  value: unknown,
) {
  const options = Array.from(el.options, (opt) => opt.value);
  if (
    (Array.isArray(normalizedValue) ? normalizedValue : [normalizedValue]).some(
      (v) => v && !options.includes(v),
    )
  ) {
    console.error(
      "A controlled `<select>`'s `value` has no matching `<option>`:",
      value,
    );
  }
}

// Writes `open` only: modality has no attribute, so an app that opens a dialog
// with `showModal()` must also close it with `close()`.
export function _attr_details_or_dialog_open_default(
  scope: Scope,
  nodeAccessor: Accessor,
  open: unknown,
) {
  if (scope[AccessorProp.Gen] === runId) {
    (scope[nodeAccessor] as HTMLDetailsElement).open =
      isNotNullishOrFalse(open);
  }
}
export function _attr_details_or_dialog_open(
  scope: Scope,
  nodeAccessor: Accessor,
  open: unknown,
  openChange: unknown,
) {
  const normalizedOpen = (scope[AccessorPrefix.ControlledValue + nodeAccessor] =
    isNotNullishOrFalse(open));
  if (MARKO_DEBUG) {
    assertHandlerIsFunction("openChange", openChange);
  }
  scope[AccessorPrefix.ControlledHandler + nodeAccessor] = openChange;
  scope[AccessorPrefix.ControlledType + nodeAccessor] = openChange
    ? ControlledType.DetailsOrDialogOpen
    : ControlledType.None;

  if (openChange && scope[AccessorProp.Gen] < runId) {
    (scope[nodeAccessor] as HTMLDetailsElement).open = normalizedOpen;
  } else {
    _attr_details_or_dialog_open_default(scope, nodeAccessor, normalizedOpen);
  }
}
export function _attr_details_or_dialog_open_script(
  scope: Scope,
  nodeAccessor: Accessor,
) {
  const el = scope[nodeAccessor] as HTMLDetailsElement;
  observeControlled(
    scope,
    nodeAccessor,
    { attributes: true, attributeFilter: ["open"] },
    (_) => {
      const openChange = scope[
        AccessorPrefix.ControlledHandler + nodeAccessor
      ] as undefined | ((value: unknown) => unknown);

      if (
        openChange &&
        el.open === !scope[AccessorPrefix.ControlledValue + nodeAccessor]
      ) {
        const newValue = el.open;
        el.open = !newValue;
        openChange(newValue);
        run();
      }
    },
  );
}

// A spread re-render re-runs the setup script; re-observing with the scope's
// observer updates that registration instead of adding one.
function observeControlled(
  scope: Scope,
  nodeAccessor: Accessor,
  init: MutationObserverInit,
  callback: MutationCallback,
) {
  (
    (scope[AccessorPrefix.ControlledObserver + nodeAccessor] ||=
      new MutationObserver(callback)) as MutationObserver
  ).observe(scope[nodeAccessor] as Element, init);
}

function syncControllableFormInput<
  T extends HTMLSelectElement | HTMLInputElement | HTMLTextAreaElement,
>(
  el: T,
  hasChanged: (el: T) => boolean | undefined,
  onChange: (ev?: Event) => void,
) {
  (el as any)._ = onChange;
  (el as any).c = hasChanged;
  // `input` only: browsers and autofill fire it for every control, so a lone
  // `change` (eg testing-library's `fireEvent.change`) goes unhandled.
  delegate("input", handleChange);
  delegate("reset", handleFormReset);

  if (isResuming && hasChanged(el)) {
    queueMicrotask(onChange);
  }
}

function handleChange(ev: Event) {
  (ev.target as any)._?.(ev);
}

function handleFormReset(ev: Event) {
  const handlers: (() => void)[] = [];
  let i = 0;
  let el;
  while ((el = (ev.target as HTMLFormElement)[i++])) {
    if ((el as any)._ && (el as any).c(el)) {
      handlers.push((el as any)._);
    }
  }

  if (keepControlled) {
    handlers.forEach((change) => change());
  } else {
    requestAnimationFrame(
      (_) =>
        ev.defaultPrevented ||
        (runResetAct
          ? runResetAct(handlers)
          : handlers.forEach((change) => change())),
    );
  }
}

// A navigation's reset of the form it submitted: the uncontrolled fields show the
// defaults its page wrote, and each controlled field keeps what it shows.
export function resetSubmitted(form: HTMLFormElement) {
  keepControlled = 1;
  // The form's own reset (a control named `reset` shadows it), whose event fires
  // within the call, before the fields reset (Chromium, Firefox); it returns unset.
  keepControlled = HTMLFormElement.prototype.reset.call(form);
}

// Installed by `<draft>`, which runs a reset's handlers so each draft they reach
// follows its source again.
export function installResetAct(run: typeof runResetAct) {
  runResetAct = run;
}

function hasValueChanged(el: HTMLInputElement) {
  return el.value !== el.defaultValue;
}

function hasCheckboxChanged(el: HTMLInputElement) {
  return el.checked !== el.defaultChecked;
}

function hasSelectChanged(el: HTMLSelectElement) {
  for (const opt of el.options) {
    if (opt.selected !== opt.defaultSelected) {
      return true;
    }
  }
}

function normalizeStrProp(value: unknown) {
  return normalizeAttrValue(value) || "";
}

function updateList(arr: unknown[], val: unknown, push: boolean) {
  const index = arr.indexOf(val);
  return (
    (push
      ? !~index && [...arr, val]
      : ~index && arr.slice(0, index).concat(arr.slice(index + 1))) || arr
  );
}

// Each claims its controlled attrs out of a spread and returns the pattern of
// names the attr loop must then skip.
export function _controllable_input(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
) {
  if ("checked" in nextAttrs || "checkedChange" in nextAttrs) {
    _attr_input_checked(
      scope,
      nodeAccessor,
      nextAttrs.checked,
      nextAttrs.checkedChange,
    );
    return /^checked(?:Value)?(?:Change)?$/;
  }

  if ("checkedValue" in nextAttrs || "checkedValueChange" in nextAttrs) {
    _attr_input_checkedValue(
      scope,
      nodeAccessor,
      nextAttrs.checkedValue,
      nextAttrs.checkedValueChange,
      nextAttrs.value,
    );
    return /^(?:value|checked(?:Value)?)(?:Change)?$/;
  }

  return _controllable_textarea(
    scope,
    nodeAccessor,
    nextAttrs,
    _attr_input_value_dynamic_default,
  );
}

export function _controllable_textarea(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
  dynamicDefault?: typeof _attr_input_value_dynamic_default,
) {
  if ("value" in nextAttrs || "valueChange" in nextAttrs) {
    _attr_input_value(
      scope,
      nodeAccessor,
      nextAttrs.value,
      nextAttrs.valueChange,
      dynamicDefault,
    );
    return /^value(?:Change)?$/;
  }
}

export function _controllable_select(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
) {
  if ("value" in nextAttrs || "valueChange" in nextAttrs) {
    _attr_select_value(
      scope,
      nodeAccessor,
      nextAttrs.value,
      nextAttrs.valueChange,
    );
    return /^value(?:Change)?$/;
  }
}

export function _controllable_open(
  scope: Scope,
  nodeAccessor: Accessor,
  nextAttrs: Record<string, unknown>,
) {
  if ("open" in nextAttrs || "openChange" in nextAttrs) {
    _attr_details_or_dialog_open(
      scope,
      nodeAccessor,
      nextAttrs.open,
      nextAttrs.openChange,
    );
    return /^open(?:Change)?$/;
  }
}
