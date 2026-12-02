export function getNodePath(node: Node) {
  const body = node.ownerDocument?.body;
  if (node === body) return node.nodeName.toLowerCase();

  let suffix = "";
  let cur: Node | null = node;

  if (isText(cur)) {
    const { parentNode } = cur;
    suffix = "::text";
    if (parentNode) {
      let offset = 0;
      let hasOtherText = false;
      let found = false;
      for (
        let child = parentNode.firstChild;
        child;
        child = child.nextSibling
      ) {
        if (!isIgnoredNode(child)) {
          if (child === cur) {
            found = true;
          } else if (isText(child)) {
            hasOtherText = true;
            if (!found) offset += child.length;
          }
        }
      }
      if (found && hasOtherText) suffix += `@${offset}`;
    }
    cur = parentNode as Node | null;
    if (!cur || cur === body) return suffix;
  }

  let path = "";
  while (cur) {
    if (isElement(cur)) {
      const uniqueName = getUniqueName(cur);
      if (uniqueName) {
        path = path ? `${uniqueName} > ${path}` : uniqueName;
        break;
      }
    }

    const { parentNode } = cur;
    const { nodeName } = cur;
    let name = nodeName.toLowerCase();

    if (parentNode) {
      let i = 0;
      let hasLater = false;
      let found = false;
      let child = parentNode.firstChild;
      while (child) {
        if (!isIgnoredNode(child)) {
          if (child === cur) {
            found = true;
          } else if (child.nodeName === nodeName) {
            if (found) {
              hasLater = true;
              break;
            } else {
              i++;
            }
          }
        }
        child = child.nextSibling;
      }
      if (i > 0 || hasLater) name += `:nth-of-type(${i + 1})`;
    }

    path = path ? `${name} > ${path}` : name;

    if (!parentNode || parentNode === body) break;
    cur = parentNode as Node;
  }

  return path + suffix;
}

export function getNodeName(node: Node): string {
  if (isText(node)) {
    const { nodeValue } = node;
    return nodeValue ? `::text(${JSON.stringify(nodeValue)})` : "::text";
  }
  return (
    (isElement(node) && getUniqueName(node)) || node.nodeName.toLowerCase()
  );
}

function getUniqueName(el: HTMLElement) {
  if (el.id) {
    return `#${el.id}`;
  }

  if (el.classList.length && el.ownerDocument) {
    const selector = `.${[...el.classList].join(".")}`;
    if (el.ownerDocument.querySelectorAll(selector).length === 1) {
      return selector;
    }
  }
}

// Nodes under their parent, without their position among its children.
export function getNodeSelector(nodes: Node[], parent: Node): string {
  const names = nodes.map(getNodeName);
  if (parent === parent.ownerDocument?.body) return names.join(", ");
  const rhs = names.length === 1 ? names[0] : `:is(${names.join(", ")})`;
  const parentPath = getNodePath(parent);
  return nodes.length === 1 && isText(nodes[0])
    ? parentPath + rhs
    : `${parentPath} > ${rhs}`;
}

export function isIgnoredNode(node: Node) {
  return isMarkoComment(node) || isIgnoredTag(node) || isEmptyTextNode(node);
}

export function isDocument(node: Node): node is Document {
  return node.nodeType === 9;
}

export function isElement(node: Node): node is HTMLElement {
  return node.nodeType === 1;
}

export function isInputElement(node: Element): node is HTMLInputElement {
  return node.tagName === "INPUT";
}

export function isOptionElement(node: Element): node is HTMLOptionElement {
  return node.tagName === "OPTION";
}

export function isTextAreaElement(node: Element): node is HTMLTextAreaElement {
  return node.tagName === "TEXTAREA";
}

function isMarkoComment(node: Node): node is Comment {
  if (!isComment(node)) return false;
  const { data } = node;
  // Match the marker grammars: `commentPrefix` + a sigil from
  // `common/constants/resume-symbol.ts` / `html/constants/mark.ts`, or a
  // Marko 5 (runtime-class) `runtimeId` + `^`/`#`/`/` component boundary.
  return !data || /^[a-zA-Z$_]\w*[$%&([\]'|)}!#^/*]/.test(data);
}

function isIgnoredTag(
  node: Node,
): node is
  | HTMLLinkElement
  | HTMLTitleElement
  | HTMLStyleElement
  | HTMLScriptElement {
  if (!isElement(node)) return false;
  if (node.localName === "t") return true;
  // Only the HTML ones: an svg `<style>` or `<title>` is content to snapshot.
  switch (
    node.namespaceURI === "http://www.w3.org/1999/xhtml" &&
    node.localName
  ) {
    case "link":
    case "title":
    case "style":
      return true;
    case "script":
      switch ((node as HTMLScriptElement).type) {
        case "":
        case "module":
          return true;
        default:
          return false;
      }
    default:
      return false;
  }
}

function isText(node: Node): node is Text {
  return node.nodeType === 3;
}

function isComment(node: Node): node is Comment {
  return node.nodeType === 8;
}

function isEmptyTextNode(node: Node): node is Text {
  return isText(node) && !node.nodeValue;
}
