import {
  assertToggledClassNames,
  assertUniqueClassNames,
} from "../../common/errors";
import { stringifyStyleEntry, toDelimitedString } from "../../common/helpers";
import {
  type Accessor,
  AccessorPrefix,
  ControlledType,
  PatchKey,
  PatchPairing,
} from "../../common/types";
import {
  _attr as _base_attr,
  _attr_class as _base_attr_class,
  _attr_details_or_dialog_open as _base_attr_details_or_dialog_open,
  _attr_input_checked as _base_attr_input_checked,
  _attr_input_checkedValue as _base_attr_input_checkedValue,
  _attr_input_value as _base_attr_input_value,
  _attr_option_value as _base_attr_option_value,
  _attr_select_value as _base_attr_select_value,
  _attr_style as _base_attr_style,
  _attr_textarea_value as _base_attr_textarea_value,
  _attrs as _base_attrs,
  _attrs_partial as _base_attrs_partial,
  escapeDoubleQuotedAttrValue,
} from "../attrs";
import type { ServerRenderer } from "../template";
import { type GroupMask, _html, getState } from "../writer";
import { renderPatchedContent, writeDynamicTagEntry } from "./dynamic-tag";
import {
  _patch_bind,
  normalizeAttr,
  normalizeAttrsSet,
  normalizePatchValue,
  PatchRenderState,
  ensureFills,
  getUpdatesFrom,
  writeNamedFill,
} from "./writer";

// A patched attribute (`scopeId` and its element's accessor given) renders on a
// page and writes its entry in a patch render, so its value evaluates once.
export function _attr(
  name: string,
  value: unknown,
  scopeId?: number,
  accessor?: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  return (
    writeAttrFill(name, value, scopeId, accessor, mask, group) ??
    _base_attr(name, value)
  );
}

export function _attr_class(
  value: unknown,
  scopeId?: number,
  accessor?: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  return (
    writeAttrFill("class", value, scopeId, accessor, mask, group) ??
    _base_attr_class(value)
  );
}

export function _attr_style(
  value: unknown,
  scopeId?: number,
  accessor?: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  return (
    writeAttrFill("style", value, scopeId, accessor, mask, group) ??
    _base_attr_style(value)
  );
}

// A style value read from a module, as text in a shell's double-quoted attribute.
export function _attr_style_text(value: unknown) {
  return escapeDoubleQuotedAttrValue(
    toDelimitedString(value, ";", stringifyStyleEntry),
  );
}

// A class or style the client writes item by item over the template's static parts:
// a page renders both, and a patch writes each item as the page renders it.
export function _attr_class_items(
  statics: string,
  items: Record<string, unknown>,
  scopeId: number,
  accessor: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  const fills = ensureFills(scopeId, mask, group);
  if (fills === undefined) return _base_attr_class([statics, items]);
  // As the page's render checks what it writes, and the client a toggle's names.
  if (MARKO_DEBUG) {
    assertUniqueClassNames([statics, items]);
    for (const key in items) assertToggledClassNames(key);
  }
  if (!fills) return "";
  for (const key in items) {
    const on = items[key] ? 1 : 0;
    // A style import read or a multi-word key may hold several names.
    let start = 0;
    let end;
    do {
      end = key.indexOf(" ", start);
      writeNamedFill(
        fills,
        PatchKey.AttrClassItem,
        accessor,
        key.slice(start, end >>> 0),
        on,
      );
    } while ((start = end + 1));
  }
  return "";
}

export function _attr_style_items(
  statics: unknown,
  items: Record<string, unknown>,
  scopeId: number,
  accessor: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  const fills = ensureFills(scopeId, mask, group);
  if (fills === undefined) return _base_attr_style([statics, items]);
  if (!fills) return "";
  for (const name in items) {
    writeNamedFill(
      fills,
      PatchKey.AttrStyleItem,
      accessor,
      name,
      normalizePatchValue(items[name]),
    );
  }
  return "";
}

// An option's `value` renders through the select-aware writer (it may add
// `selected`); the patch entry is the plain attribute the client re-syncs.
export function _attr_option_value(
  value: unknown,
  scopeId?: number,
  accessor?: Accessor,
  mask?: GroupMask,
  group?: number,
) {
  return (
    writeAttrFill("value", value, scopeId, accessor, mask, group) ??
    _base_attr_option_value(value)
  );
}

// A patch render's entry for the attribute, as the page renders it; none on a page.
function writeAttrFill(
  name: string,
  value: unknown,
  scopeId: number | undefined,
  accessor: Accessor | undefined,
  mask: GroupMask | undefined,
  group: number | undefined,
) {
  const fills =
    scopeId === undefined ? undefined : ensureFills(scopeId, mask, group);
  if (fills === undefined) return;
  if (fills) {
    const attr = normalizeAttr(name, value);
    // An absent attribute only needs removing on an existing node.
    if (attr !== undefined || getUpdatesFrom(mask, group)) {
      writeNamedFill(fills, PatchKey.Attr, accessor!, name, attr);
    }
  }
  return "";
}

// A spread a patch writes passes its group: the entry carries its set as the page
// renders it, which the client's `_attrs_partial` re-applies (removing what it lacks).
export function _attrs(
  data: Record<string, unknown>,
  accessor: Accessor,
  scopeId: number,
  tagName: string,
  flag?: 0 | 1 | 2,
  mask?: GroupMask,
  group?: number,
) {
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  return fills === undefined
    ? _base_attrs(data, accessor, scopeId, tagName)
    : writeAttrsFill(
        fills,
        accessor,
        data,
        tagName,
        flag === 2 && keepsPageNonce(data) ? { nonce: 1 } : 0,
        flag,
      );
}

// Static attrs after the spread render separately, so the entry names them
// (`skip`) for the client to leave alone, and the set leaves them out.
export function _attrs_partial(
  data: Record<string, unknown>,
  skip: Record<string, 1>,
  accessor: Accessor,
  scopeId: number,
  tagName: string,
  flag?: 0 | 1 | 2,
  mask?: GroupMask,
  group?: number,
) {
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  return fills === undefined
    ? _base_attrs_partial(data, skip, accessor, scopeId, tagName)
    : writeAttrsFill(
        fills,
        accessor,
        data,
        tagName,
        flag === 2 && keepsPageNonce(data) ? { ...skip, nonce: 1 } : skip,
        flag,
      );
}

// A spread whose nonce a patch render left empty keeps the live element's.
function keepsPageNonce(data: Record<string, unknown>) {
  return data.nonce == null && getState().$global.cspNonce;
}

// Flag `1` marks a spread owning the element's controllable; the array form
// carries `skip` and that mark without key bytes.
function writeAttrsFill(
  fills: Record<string, unknown> | 0,
  accessor: Accessor,
  data: Record<string, unknown>,
  tagName: string,
  skip: Record<string, 1> | 0,
  flag: 0 | 1 | 2 | undefined,
) {
  if (fills) {
    const set = normalizeAttrsSet(data, tagName, skip) ?? 0;
    fills[PatchKey.Attrs + accessor] =
      flag === 1 ? [set, skip, 1] : skip ? [set, skip] : set;
  }
  return "";
}

// A native tag's `content=` a patch writes passes its group and ships as an
// `AttrContent` entry; other content renders as an unpaired dynamic tag's does.
export function _attr_content(
  accessor: Accessor,
  scopeId: number,
  content: ServerRenderer | undefined,
  site: number,
  markerGuard?: 1 | 0,
  mask?: GroupMask,
  group?: number,
) {
  renderPatchedContent(
    accessor,
    scopeId,
    content,
    markerGuard,
    getContentPairing(scopeId, accessor, content, mask, group),
    site,
  );
}

// A spread that may carry `content`: the set patches as attributes and
// the content as an `AttrContent` entry, the way a static `content=` does.
export function _attrs_content(
  data: Record<string, unknown>,
  accessor: Accessor,
  scopeId: number,
  tagName: string,
  markerGuard: 1 | 0 | undefined,
  site: number,
  controllable?: 0 | 1,
  mask?: GroupMask,
  group?: number,
) {
  const content = data?.content as ServerRenderer | undefined;
  const pairing = getContentPairing(scopeId, accessor, content, mask, group);
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  if (fills === undefined) {
    _html(`${_base_attrs(data, accessor, scopeId, tagName)}>`);
  } else {
    writeAttrsFill(fills, accessor, data, tagName, 0, controllable);
  }
  renderPatchedContent(accessor, scopeId, content, markerGuard, pairing, site);
}

export function _attrs_partial_content(
  data: Record<string, unknown>,
  skip: Record<string, 1>,
  accessor: Accessor,
  scopeId: number,
  tagName: string,
  markerGuard: 1 | 0 | undefined,
  site: number,
  controllable?: 0 | 1,
  mask?: GroupMask,
  group?: number,
) {
  const content = data?.content as ServerRenderer | undefined;
  const pairing = getContentPairing(scopeId, accessor, content, mask, group);
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  if (fills === undefined) {
    _html(`${_base_attrs_partial(data, skip, accessor, scopeId, tagName)}>`);
  } else {
    writeAttrsFill(fills, accessor, data, tagName, skip, controllable);
  }
  renderPatchedContent(accessor, scopeId, content, markerGuard, pairing, site);
}

// Content no patch entry names (no group passed) is the resumed page's.
function getContentPairing(
  scopeId: number,
  accessor: Accessor,
  content: unknown,
  mask: GroupMask | undefined,
  group: number | undefined,
) {
  return group === undefined
    ? PatchPairing.Skip
    : writeDynamicTagEntry(
        scopeId,
        PatchKey.AttrContent + accessor,
        content,
        0,
        0,
        0,
        mask,
        group,
      );
}

// A patched control writes its entries from the values it renders, so each
// evaluates once; a patch render ships the entries alone.
export function _attr_input_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  patched: ControlPatched = 0,
  mask?: GroupMask,
  group?: number,
) {
  // Bit 4 (a dynamic `type=`) or 8 (a type whose value is its attribute) names the
  // default writer the input's client render passes.
  return patchControl(
    scopeId,
    nodeAccessor,
    patched & 4
      ? ControlledType.InputValueDynamic
      : patched & 8
        ? ControlledType.InputValueAttribute
        : ControlledType.InputValue,
    value,
    valueChange,
    patched,
    mask,
    group,
  )
    ? ""
    : _base_attr_input_value(scopeId, nodeAccessor, value, valueChange);
}

export function _attr_input_checked(
  scopeId: number,
  nodeAccessor: Accessor,
  checked: unknown,
  checkedChange: unknown,
  patched?: ControlPatched,
  mask?: GroupMask,
  group?: number,
) {
  return patchControl(
    scopeId,
    nodeAccessor,
    ControlledType.InputChecked,
    checked,
    checkedChange,
    patched,
    mask,
    group,
  )
    ? ""
    : _base_attr_input_checked(scopeId, nodeAccessor, checked, checkedChange);
}

// The control entry pairs the group's value with this input's own.
export function _attr_input_checkedValue(
  scopeId: number,
  nodeAccessor: Accessor,
  checkedValue: unknown,
  checkedValueChange: unknown,
  value: unknown,
  patched: ControlPatched = 0,
  mask?: GroupMask,
  group?: number,
) {
  return patchControl(
    scopeId,
    nodeAccessor,
    ControlledType.InputCheckedValue,
    patched & 1 && [checkedValue, value],
    checkedValueChange,
    patched,
    mask,
    group,
  )
    ? ""
    : _base_attr_input_checkedValue(
        scopeId,
        nodeAccessor,
        checkedValue,
        checkedValueChange,
        value,
      );
}

export function _attr_details_or_dialog_open(
  scopeId: number,
  nodeAccessor: Accessor,
  open: unknown,
  openChange: unknown,
  patched?: ControlPatched,
  mask?: GroupMask,
  group?: number,
) {
  return patchControl(
    scopeId,
    nodeAccessor,
    ControlledType.DetailsOrDialogOpen,
    open,
    openChange,
    patched,
    mask,
    group,
  )
    ? ""
    : _base_attr_details_or_dialog_open(
        scopeId,
        nodeAccessor,
        open,
        openChange,
      );
}

// The entries precede the content, whose options write their own.
export function _attr_select_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  content: () => void,
  patched?: ControlPatched,
  mask?: GroupMask,
  group?: number,
) {
  if (
    patchControl(
      scopeId,
      nodeAccessor,
      ControlledType.SelectValue,
      value,
      valueChange,
      patched,
      mask,
      group,
    )
  ) {
    content();
  } else {
    _base_attr_select_value(scopeId, nodeAccessor, value, valueChange, content);
  }
}

export function _attr_textarea_value(
  scopeId: number,
  nodeAccessor: Accessor,
  value: unknown,
  valueChange: unknown,
  patched?: ControlPatched,
  mask?: GroupMask,
  group?: number,
) {
  return patchControl(
    scopeId,
    nodeAccessor,
    ControlledType.InputValue,
    value,
    valueChange,
    patched,
    mask,
    group,
  )
    ? ""
    : _base_attr_textarea_value(scopeId, nodeAccessor, value, valueChange);
}

// Bits: 1 the control's value entry, 2 its change handler's bind entry; the
// control's attributes read as one group, which both take.
// A handler's bind (`2`) ships only with its control's entry (`1`).
type ControlPatched = 0 | 1 | 3 | 5 | 7 | 11;

// The handler's bind entry applies first, then the value's control entry (its
// kind digit rides the key ahead of the accessor); true on a patch render.
function patchControl(
  scopeId: number,
  nodeAccessor: Accessor,
  kind: ControlledType,
  value: unknown,
  handler: unknown,
  patched: ControlPatched = 0,
  mask: GroupMask | undefined,
  group: number | undefined,
) {
  if (!(getState() instanceof PatchRenderState)) return false;
  if (patched & 2) {
    _patch_bind(
      scopeId,
      PatchKey.Write + AccessorPrefix.ControlledHandler + nodeAccessor,
      handler,
      mask,
      group,
    );
  }
  if (patched & 1) {
    const fills = ensureFills(scopeId, mask, group);
    if (fills) {
      fills[PatchKey.Control + kind + nodeAccessor] =
        normalizePatchValue(value);
    }
  }
  return true;
}
