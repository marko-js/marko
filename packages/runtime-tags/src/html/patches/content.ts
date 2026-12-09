import { type Accessor, PatchKey } from "../../common/types";
import {
  _escape as _base_escape,
  _escape_comment as _base_escape_comment,
  _escape_script as _base_escape_script,
  _escape_style as _base_escape_style,
  _escape_style_value as _base_escape_style_value,
  _to_text,
  _unescaped,
} from "../content";
import {
  type GroupMask,
  _html_mark as _base_html_mark,
  _text_mark as _base_text_mark,
} from "../writer";
import {
  _client_guard,
  normalizePatchValue,
  ensureFills,
  writeNamedFill,
} from "./writer";

// A hole a patch writes passes its group: a patch render writes its fill, a page
// renders it with main's resume marking.
export function _text_mark(
  scopeId: number,
  accessor: Accessor,
  value: unknown,
  markerGuard?: number,
  mask?: GroupMask,
  group?: number,
) {
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  if (fills === undefined) {
    return _base_text_mark(scopeId, accessor, value, markerGuard);
  }
  if (fills) fills[PatchKey.Text + accessor] = normalizePatchText(value);
  return "";
}

// An unescaped hole: the entry carries the markup string the client parses
// into the hole's range; the output writer marks that range for resume.
export function _html_mark(
  scopeId: number,
  accessor: Accessor,
  value: unknown,
  markerGuard?: number,
  mask?: GroupMask,
  group?: number,
) {
  const fills =
    group === undefined ? undefined : ensureFills(scopeId, mask, group);
  if (fills === undefined) {
    return _base_html_mark(scopeId, accessor, value, markerGuard);
  }
  if (fills) fills[PatchKey.Html + accessor] = _unescaped(value);
  return "";
}

// A patched `<style>` value passes its scope, node, property and group, and writes
// its declaration; its entry writes a created scope's shell, alone for a client value.
export function _escape_style_value(
  value: unknown,
  scopeId?: number,
  accessor?: Accessor,
  name?: string,
  mask?: GroupMask,
  group?: number,
) {
  const fills =
    group === undefined ? undefined : ensureFills(scopeId!, mask, group, 1);
  if (fills === undefined) {
    return (name ? name + ":" : "") + _base_escape_style_value(value);
  }
  if (fills) {
    if (_client_guard(mask, group)) {
      fills[PatchKey.Style + accessor!] = 0;
    } else {
      writeNamedFill(
        fills,
        PatchKey.Style,
        accessor!,
        name!,
        normalizePatchValue(value),
      );
    }
  }
  return "";
}

// A text-only body a patch writes passes its scope, key and group: its entry
// carries the plain text, which a page escapes per namespace.
export const _escape = /*@__PURE__*/ withTextFill(_base_escape);
export const _escape_comment = /*@__PURE__*/ withTextFill(_base_escape_comment);
export const _escape_script = /*@__PURE__*/ withTextFill(_base_escape_script);
export const _escape_style = /*@__PURE__*/ withTextFill(_base_escape_style);

function withTextFill(escape: (value: unknown) => string) {
  return (
    value: unknown,
    scopeId?: number,
    key?: string,
    mask?: GroupMask,
    group?: number,
  ) => {
    const fills =
      group === undefined ? undefined : ensureFills(scopeId!, mask, group);
    if (fills === undefined) return escape(value);
    if (fills) fills[key!] = normalizePatchText(value);
    return "";
  };
}

// The client writes a text value as `_to_text` makes it, as the page did: a
// number ships bare.
function normalizePatchText(value: unknown) {
  return typeof value === "number" ? value : _to_text(value);
}
