import { ROOT_SCOPE_ID } from "../../common/meta";
import { RendererProp } from "../../common/types";
import {
  Reference,
  type Registered,
  SerializerState,
  quoteRegistryId,
  toObjectKey,
  writeDeferred,
  writeLocalArgs,
  writeProp,
} from "../serializer";
import { type Boundary, getScopeId } from "../writer";
import { type PatchRenderState, shipNamedShell } from "./writer";

// A patch flush is one flat entry tree per line: no fn wrapper, no list
// brackets, and no scope ids, since the live page maps none to its scopes.
export class PatchSerializerState extends SerializerState {
  // Fetched strings reach script.text directly, without an HTML parser.
  override inline = false;

  // Every boundary a patch render serializes is its own.
  declare boundary: Boundary & { state: PatchRenderState };

  // A flush's tree is no live scope, so a later flush references it by its
  // index here, which the client's response context counts the same way.
  trees = 0;

  // Each flush is its own tree (the scope object is shared).
  override scopeRef() {
    return new Reference(
      null,
      null,
      this.flushId,
      null,
      "_(" + this.trees + ")",
    );
  }

  // The flush's tree, written as `writeObjectProps` would, without tracking
  // the identity of nodes the patch writers built (each appears once).
  override writeScopeProps(props: object, ref: Reference) {
    return writePatchProps(
      this,
      props,
      ref,
      this.boundary.state.patchTreeNodes!,
    );
  }

  // A patch run has no cursor: its single flush is the page root, and an
  // empty one is never keyed.
  override scopesCursor() {
    this.trees++;
    return "";
  }

  // The assignments run on the built tree, which stays the flush's value:
  // `[{…},_.b.c=_.b][0]`.
  override writeTrailing(scopesIndex: number) {
    if (!~scopesIndex) return super.writeTrailing(scopesIndex);
    this.buf[scopesIndex] = "[" + this.buf[scopesIndex];
    writeDeferred(this);
    this.buf.push("][0]");
    return "";
  }

  override wrapPayload(result: string) {
    return result;
  }

  // Only content is marked, resolving to a renderer as the flush parses; a function
  // stays a call made on use (its module may load later), its render-only locals its scope.
  override writeScopedRegistration(
    val: WeakKey,
    parent: Reference | null,
    accessor: string,
    registered: Registered,
  ) {
    const { state } = this.boundary;
    const ref = new Reference(parent, accessor, this.flushId, this.buf.length);
    const content = (val as { [RendererProp.Id]?: string })[RendererProp.Id];
    // As in the document, two reads of one registration share a reference.
    this.refs.set(val, ref);
    this.buf.push("_([");
    this.writeScopePath(getScopeId(registered.scope)!, registered.id);
    this.buf.push("]," + quoteRegistryId(shipNamedShell(state, registered.id)));
    if (content) this.buf.push(",1");
    // An attribute tag loop's values lead. The closures after them take a scope: a patch
    // writes those to it (`writeLocals`).
    const local = registered.locals?.()[0];
    if (local) writeLocalArgs(this, ref, [local]);
    this.buf.push(")");
  }

  // Patch scope ids have no client-side map, so a bound registration names
  // its scope by the links down from the page root (written root first).
  writeScopePath(scopeId: number, id: string) {
    if (scopeId === ROOT_SCOPE_ID) return;
    if (MARKO_DEBUG && !this.boundary.state.patchLinks[scopeId]) {
      throw new Error(`A patch cannot send the scoped registration "${id}".`);
    }
    const link = this.boundary.state.patchLinks[scopeId];
    this.writeScopePath(link.parent, id);
    if (link.parent !== ROOT_SCOPE_ID) this.buf.push(",");
    // Accessors are compiler-made, so nothing needs escaping.
    const hop = link.hop;
    this.buf.push(
      typeof hop === "string"
        ? '"' + hop + '"'
        : '["' + hop[0] + '",' + hop[1] + "]",
    );
  }
}

function writePatchProps(
  state: PatchSerializerState,
  node: object,
  ref: Reference,
  patchTreeNodes: Set<object>,
) {
  let sep = "";
  for (const key in node) {
    sep = writePatchProp(state, node, key, ref, patchTreeNodes, sep);
  }
  return sep;
}

function writePatchProp(
  state: PatchSerializerState,
  node: object,
  key: string,
  ref: Reference,
  patchTreeNodes: Set<object>,
  sep: string,
) {
  const escapedKey = toObjectKey(key);
  const member = (node as Record<string, unknown>)[key];
  if (member === undefined) {
    state.buf.push(sep + escapedKey + ":$");
    return ",";
  }
  state.buf.push(sep + escapedKey + ":");
  if (typeof member === "object" && patchTreeNodes.has(member as object)) {
    writePatchTreeNode(
      state,
      member as object,
      ref,
      escapedKey,
      patchTreeNodes,
    );
    return ",";
  }
  if (writeProp(state, member, ref, escapedKey)) return ",";
  state.buf.pop();
  return sep;
}

// A node keeps a reference (a later flush may reach a value by its path) but
// needs no identity lookups: `writeArray` and `writePlainObject` without them.
function writePatchTreeNode(
  state: PatchSerializerState,
  node: object,
  parent: Reference,
  accessor: string,
  patchTreeNodes: Set<object>,
) {
  const ref = new Reference(parent, accessor, state.flushId, state.buf.length);
  ref.channel = state.channel;
  if (Array.isArray(node)) {
    let sep = "[";
    for (let i = 0; i < node.length; i++) {
      const item = node[i];
      state.buf.push(sep);
      sep = ",";
      if (typeof item === "object" && patchTreeNodes.has(item)) {
        writePatchTreeNode(state, item, ref, "" + i, patchTreeNodes);
      } else {
        writeProp(state, item, ref, "" + i);
      }
    }
    state.buf.push(sep === "[" ? "[]" : "]");
  } else {
    state.buf.push("{");
    writePatchProps(state, node, ref, patchTreeNodes);
    state.buf.push("}");
  }
}
