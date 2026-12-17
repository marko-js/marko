// A completed render needs only its visits. No cursor survives this script.
export const VISITS_RUNTIME_CODE = /* js */ `((
  prefix,
  renderId,
  renders,
  prefixLen,
  doc = document,
  walker = doc.createTreeWalker(doc, 129),
  render = renders[renderId] = { i: prefix, v: [], previous: renders[renderId] },
  script = doc.currentScript,
  node,
  data,
) => {
  while (node != script && (node = walker.nextNode())) {
    if ((data = node.nodeValue)?.startsWith(prefix) && data[prefixLen] > "#")
      render.v.push(node);
  }
})`;
export const WALKER_RUNTIME_CODE = /* js */ `((
  prefix,
  renderId,
  renders,
  prefixLen,
  doc = document,
  walker = doc.createTreeWalker(
    doc,
    129 /* NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_ELEMENT */,
  ),
) => {
  const render = renders[renderId] = {
    i: prefix,
    previous: renders[renderId],
    l: {},
    v: [],
    w(final, node, op, id, script = doc.currentScript) {
      // The final walk drops the parser cursor and signals the end of the stream.
      if (final) render.w = 0;
      // Stop at the calling script, where the parser is: a node another script
      // appended lies past it, ahead of what streams in later.
      while (node != script && (node = walker.nextNode())) {
        // Only reorders look up markers ("#", "!"). Keep ordinary visits
        // out of this lookup so they can be released as they are consumed.
        op = (id = node.nodeValue)?.startsWith(prefix) && id[prefixLen];
        if (op) {
          if (op > "#") render.v.push(node);
          else render.l[id = id.slice(prefixLen + 1)] = node;
        }
        render.x?.(op, id, node);
      }
      render.m?.();
    },
  };
  renders.$?.(renderId);
})`;
export const REORDER_RUNTIME_CODE = /* js */ `((
  runtime,
  onNextSibling,
  placeholder,
  nextSibling,
  // A client count can finish after the last walk releases the registry's lookup.
  markers = runtime.l,
  placeholders = runtime.p = {},
  replace = (id, container) => markers[id].replaceWith(...container.childNodes),
) => {
  runtime.j = {};
  runtime.x = (op, id, node, placeholderRoot, placeholderCb) => {
    if (node === nextSibling) {
      onNextSibling();
    }

    if (op == "#") {
      (placeholders[id] = placeholder).i++;
    } else if (node.tagName == "T" && (id = node.getAttribute(runtime.i))) {
      nextSibling = node.nextSibling;
      onNextSibling = (_) => {
        node.remove();
        placeholderRoot || replace(id, node);
        placeholder.c();
      };
      placeholder =
        placeholders[id] ||
        (placeholderRoot = placeholders[id] =
          {
            // The writer streams a reorder only after its markers.
            i: 1,
            r: id,
            // Resume may still walk markers inside the dropped placeholder, so
            // park it in any detached parent (a bare <t> clone is the cheapest).
            c(key = "^" + id, start = markers[key]) {
              if (--placeholderRoot.i) return 1;
              for (
                let removed = node.cloneNode();
                removed.prepend(
                  (nextSibling = markers[id].previousSibling || start),
                ),
                  start != nextSibling;

              );
              // The callback closes over every marker. A live sibling must not
              // keep that lookup or the detached placeholder once it settles.
              placeholderRoot.c = placeholderRoot.m = nextSibling = markers[key] = 0;
              replace(id, node);
            },
          });
      // Opens the chunk's visits for resume to parent to the root's branch; the
      // walk that this chunk's own script triggers closes it.
      runtime.v.push({ data: runtime.i + "*" + placeholder.r });
      // repurpose "op" for callbacks ...carefully
      if ((op = runtime.j[id])) {
        placeholderCb = placeholder.c;
        placeholder.c = (_) => placeholderCb() || op(runtime.r);
      }
    }
  };
})`;
