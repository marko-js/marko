import { dirname, isAbsolute, join } from "path";

import type { TagDefinition, TemplateFile } from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";

import { getVirtualPath, resolveRelativePathFrom } from "../taglib/import";
import { compile } from "../util/compile-file";
import { resolveImport } from "../util/resolve";
import { getFile } from "./get-file";

const IMPORTS_KEY = Symbol();

interface Imported {
  declaration: t.NodePath<t.ImportDeclaration>;
  named: Map<string, string>;
}

type ImportFile = t.BabelFile & {
  [IMPORTS_KEY]?: Map<string, Imported>;
};

export function resolveRelativePath(
  file: t.BabelFile | TemplateFile,
  request: string,
  tagDef?: TagDefinition,
) {
  const { optimize, fileSystem } = getFile().markoOpts;
  return resolveRelativePathFrom(
    file.filename,
    request,
    tagDef,
    optimize,
    fileSystem,
  );
}

// Move a browser import from a template to the entry that links it.
// Keep a bare import when both resolve it alike (or only the bundler can).
// Private files and nested package versions must keep their original target.
export function resolveEntryImport(
  file: Pick<t.BabelFile, "filename">,
  request: string,
) {
  const entry = getFile();
  if (file.filename === entry.filename)
    return resolveRelativePath(entry, request);
  const { fileSystem } = entry.markoOpts;
  const { dependencies } = entry[compile];
  let target;
  if (request[0] === "." || isAbsolute(request)) {
    target = request[0] === "." ? join(file.filename, "..", request) : request;
    request = resolveRelativePath(entry, target);
    if (request[0] === ".") return request;
  } else {
    target = resolveImport(
      fileSystem,
      dirname(file.filename),
      request,
      dependencies,
      true,
    );
    if (!target || !isAbsolute(target)) return request;
  }
  return resolveImport(
    fileSystem,
    dirname(entry.filename),
    request,
    dependencies,
    true,
  ) === target
    ? request
    : getVirtualPath(entry.filename, target);
}

export function importDefault(
  file: t.BabelFile,
  request: string,
  nameHint?: string,
) {
  const { declaration } = getImport(file, request);

  if (!nameHint) {
    return;
  }

  let specifier: t.ImportDefaultSpecifier | undefined;
  for (const s of declaration.node.specifiers) {
    if (s.type === "ImportDefaultSpecifier") {
      specifier = s;
      break;
    }
  }

  if (!specifier) {
    specifier = t.importDefaultSpecifier(
      file.path.scope.generateUidIdentifier(nameHint),
    );
    declaration.pushContainer("specifiers", specifier);
  }

  return t.identifier(specifier.local.name);
}

export function importNamed(
  file: t.BabelFile,
  request: string,
  name: string,
  nameHint = name,
) {
  const { declaration, named } = getImport(file, request);
  let localName = named.get(name);

  if (!localName) {
    localName = file.path.scope.generateUid(nameHint);
    named.set(name, localName);
    declaration.pushContainer(
      "specifiers",
      t.importSpecifier(t.identifier(localName), t.identifier(name)),
    );
  }

  return t.identifier(localName);
}

export function importStar(
  file: t.BabelFile,
  request: string,
  nameHint?: string,
) {
  const { declaration } = getImport(file, request);

  if (!nameHint) {
    return;
  }

  let specifier: t.ImportNamespaceSpecifier | undefined;
  for (const s of declaration.node.specifiers) {
    if (s.type === "ImportNamespaceSpecifier") {
      specifier = s;
      break;
    }
  }

  if (!specifier) {
    specifier = t.importNamespaceSpecifier(
      file.path.scope.generateUidIdentifier(nameHint),
    );
    declaration.pushContainer("specifiers", specifier);
  }

  return t.identifier(specifier.local.name);
}

// Only these helpers edit the declarations they create, so `named` stays in
// sync with the declaration's named specifiers.
function getImport(file: ImportFile, request: string): Imported {
  let imports = file[IMPORTS_KEY];

  if (!imports) {
    imports = file[IMPORTS_KEY] = new Map();
  }

  let imported = imports.get(request);

  if (!imported) {
    // Keyed by the request both as given and resolved, since resolving a
    // resolved request returns it unchanged.
    const resolved = resolveRelativePath(file, request);
    imported = imports.get(resolved);

    if (!imported) {
      imports.set(
        resolved,
        (imported = {
          declaration: file.path.pushContainer(
            "body",
            t.importDeclaration([], t.stringLiteral(resolved)),
          )[0],
          named: new Map(),
        }),
      );
    }

    imports.set(request, imported);
  }

  return imported;
}
