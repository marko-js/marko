import {
  findParentTag,
  getTagDef,
  importDefault,
  importNamed,
  isAttributeTag,
  isDynamicTag,
  isMacroTag,
  isNativeTag,
  loadFileForImport,
  loadFileForTag,
  parseExpression,
  parseStatements,
  resolveRelativePath,
  resolveTagImport,
} from "@marko/compiler/babel-utils";
import * as t from "@marko/compiler/types";
import markoPkg from "marko/package.json" with { type: "json" };

import MarkoCDATA from "./cdata";
import MarkoClass from "./class";
import MarkoComment from "./comment";
import MarkoDeclaration from "./declaration";
import MarkoDocumentType from "./document-type";
import MarkoPlaceholder from "./placeholder";
import MarkoScriptlet from "./scriptlet";
import MarkoTag from "./tag";
import MarkoText from "./text";
import addDependencies from "./util/add-dependencies";
import getComponentFiles, { getClassState } from "./util/get-component-files";
import {
  analyzeLoadImport,
  isEagerLoad,
  translateEagerLoadImport,
} from "./util/load-import";
import { optimizeHTMLWrites } from "./util/optimize-html-writes";
import { analyzeStaticVDOM } from "./util/optimize-vdom-create";

const CLASS_HYDRATION_SELF = "self";
const CLASS_HYDRATION_DESCENDANT = "descendant";

export const analyze = {
  Program: {
    enter(program) {
      const state = getClassState(program.hub.file);
      getComponentFiles(program);

      if (!state.hasComponent && !state.hasComponentBrowser) {
        state.hasComponent = program
          .get("body")
          .some((child) => child.isMarkoClass());
      }
    },
    exit(program) {
      const { file } = program.hub;
      const meta = file.metadata.marko;
      const state = getClassState(file);
      const componentFiles = getComponentFiles(program);
      const { styleFile, packageFile, componentBrowserFile } = componentFiles;

      if (packageFile) {
        meta.deps.unshift(`package: ${packageFile}`);
      }

      if (styleFile) {
        meta.deps.unshift(styleFile);
      }

      if (!meta.widgetBind) {
        if (state.hasComponentBrowser) {
          meta.component = componentBrowserFile;
        } else if (
          state.hasComponent ||
          state.hasStatefulTagParams ||
          state.hasFunctionEventHandlers
        ) {
          meta.component = file.opts.filename;
        } else if (state.hasStringEventHandlers) {
          state.implicitSplitComponent = true;
          meta.component = componentFiles.componentBrowserFile =
            "marko/src/runtime/helpers/empty-component.js";
          state.hasComponentBrowser = true;
        }
      }

      meta.component =
        meta.component && resolveRelativePath(file, meta.component);
      meta.deps = meta.deps.map((filename) =>
        typeof filename === "string"
          ? resolveRelativePath(file, filename)
          : filename,
      );
      // Tags needs only the hydration boundary when it imports this component.
      const extra = (program.node.extra ??= {});
      extra.classHydration = getClassHydrationMode(file);
      if (state.hasComponentBrowser) extra.hasComponentBrowser = true;
    },
  },
  MarkoTag(tag) {
    const { file } = tag.hub;
    const tagDef = getTagDef(tag);
    // Check if tag uses stateful tag params.
    const state = getClassState(file);
    const meta = file.metadata.marko;
    let relativePath;

    if (tagDef) {
      if (!isNativeTag(tag)) {
        relativePath = resolveRelativeTagEntry(file, tagDef);
      }
    }

    if (!relativePath && t.isStringLiteral(tag.node.name)) {
      const tagName = tag.node.name.value;
      const binding =
        /^[A-Z][a-zA-Z0-9_$]*$/.test(tagName) && tag.scope.getBinding(tagName);
      if (binding && binding.path.isImportDefaultSpecifier()) {
        const importSource = binding.path.parent.source.value;
        relativePath = resolveTagImport(tag, importSource) || importSource;
        tag.node.extra = tag.node.extra || {};
        tag.node.extra.tagNameImported = relativePath;
        if (binding.path.parentPath?.node.extra?.loadImport !== undefined) {
          tag.node.extra.tagNameLoad = true;
        }
      }
    }

    // Class and Tags templates only interoperate when imported by their `.marko` path: one reached
    // through a JS module (barrel, glob) is not seen here, so no compat runtime is linked for it.
    if (relativePath) {
      tag.node.extra = tag.node.extra || {};
      tag.node.extra.relativePath = relativePath;

      if (!meta.tags.includes(relativePath)) {
        meta.tags.push(relativePath);
      }

      const childFile = loadFileForTag(tag);
      if (childFile?.ast.program.extra?.featureType === "tags") {
        tag.node.extra.featureType = "tags";
        markInteropBoundary(file, tag);
      }
    } else if (isDynamicTag(tag)) {
      // A dynamic `<${expr}/>` whose name references an imported Tags API
      // template crosses the interop boundary and must be rendered through the
      // compat dynamic tag, the same as a statically named tags import. This
      // mirrors the Tags API translator, which resolves the whole name
      // expression (identifiers, conditionals, etc.) to detect the boundary.
      const markIfTagsImport = (scope, name) => {
        const binding = name && scope.getBinding(name);
        if (binding && binding.kind === "module") {
          const childFile = loadFileForImport(
            file,
            binding.path.parent.source.value,
          );
          if (childFile?.ast.program.extra?.featureType === "tags") {
            (tag.node.extra ??= {}).featureType = "tags";
            markInteropBoundary(file, tag);
            return true;
          }
        }
      };

      const namePath = tag.get("name");
      if (namePath.isIdentifier()) {
        markIfTagsImport(namePath.scope, namePath.node.name);
      } else {
        namePath.traverse({
          ReferencedIdentifier(idPath) {
            if (markIfTagsImport(idPath.scope, idPath.node.name)) {
              idPath.stop();
            }
          },
        });
      }
    }

    if (!(state.hasFunctionEventHandlers || state.hasStringEventHandlers)) {
      for (const attr of tag.node.attributes) {
        if (
          t.isMarkoAttribute(attr) &&
          attr.arguments &&
          /^on[-A-Z]/.test(attr.name)
        ) {
          if (
            attr.arguments.length >= 1 &&
            attr.arguments[0].type === "StringLiteral"
          ) {
            state.hasStringEventHandlers = true;
          } else {
            state.hasFunctionEventHandlers = true;
          }
          break;
        }
      }
    }

    if (
      state.hasStatefulTagParams ||
      isNativeTag(tag) ||
      isMacroTag(tag) ||
      !tag.get("body").get("params").length
    ) {
      return;
    }

    if (isDynamicTag(tag)) {
      state.hasStatefulTagParams = true;
      return;
    }

    let curTag = tag;
    while (isAttributeTag(curTag)) {
      curTag = findParentTag(curTag);
    }

    const tagFile = loadFileForTag(curTag);
    const childState = tagFile && getClassState(tagFile);
    state.hasStatefulTagParams =
      childState &&
      (childState.hasStatefulTagParams ||
        childState.hasFunctionEventHandlers ||
        (childState.hasComponent && !childState.hasComponentBrowser));
  },
  ImportDeclaration: {
    exit(path) {
      const source = path.get("source");
      const tagEntry = resolveTagImport(source, source.node.value);
      analyzeLoadImport(path, tagEntry);

      if (tagEntry) {
        const file = path.hub.file;
        const tags = file.metadata.marko.tags;
        const program = file.path.node;
        source.node.value = tagEntry;

        // Only skip a child's assets when every import loads it lazily.
        if (!tags.includes(tagEntry)) {
          tags.push(tagEntry);
          if (path.node.extra?.loadImport) {
            ((program.extra ??= {}).loadImports ??= new Set()).add(tagEntry);
          }
        } else if (!path.node.extra?.loadImport) {
          program.extra?.loadImports?.delete(tagEntry);
        }
      }
    },
  },
};

export const translate = {
  MarkoDocumentType,
  MarkoDeclaration,
  MarkoCDATA,
  MarkoTag,
  MarkoText,
  MarkoPlaceholder,
  MarkoScriptlet,
  MarkoClass,
  MarkoComment,
  ReferencedIdentifier(path) {
    if (path.node.name === "component" && !path.scope.hasBinding("component")) {
      path.replaceWith(path.hub.file._componentInstanceIdentifier);
    }
  },
  ImportDeclaration(path) {
    if (isEagerLoad(path.hub.file)) translateEagerLoadImport(path);
  },
  Program: {
    enter(path) {
      const {
        hub: { file },
      } = path;

      if (
        file.markoOpts.resolveVirtualDependency &&
        file.markoOpts.output !== "html"
      ) {
        addDependencies(file);
      }

      const { moduleCode } = getClassState(file);
      if (moduleCode) {
        path
          .replaceWith(
            t.program(parseStatements(file, moduleCode), undefined, "module"),
          )[0]
          .skip();
        return;
      }

      file._componentDefIdentifier =
        path.scope.generateUidIdentifier("componentDef");

      file._componentInstanceIdentifier =
        path.scope.generateUidIdentifier("component");

      // Pre-Analyze tree
      analyzeStaticVDOM(path);

      // Move non static content into the renderBody.
      const [renderBlock] = path.pushContainer("body", t.blockStatement([]));
      path
        .get("body")
        .filter(isRenderContent)
        .forEach((childPath) => {
          renderBlock.pushContainer("body", childPath.node);
          childPath.remove();
        });

      file._renderBlock = renderBlock;
      path.scope.crawl();
    },
    exit(path) {
      const {
        hub: { file },
      } = path;
      const { markoOpts, _inlineComponentClass } = file;
      const includeMetaInSource = markoOpts.meta;
      const meta = file.metadata.marko;
      const state = getClassState(file);
      const { componentFile, componentBrowserFile } = state.componentFiles;
      const isHTML = markoOpts.output === "html";

      const renderBlock = file._renderBlock;
      const componentClass =
        (componentFile &&
          importDefault(
            file,
            resolveRelativePath(file, componentFile),
            "marko_component",
          )) ||
        _inlineComponentClass ||
        t.objectExpression([]);

      const componentIdentifier =
        path.scope.generateUidIdentifier("marko_component");
      const componentTypeIdentifier = path.scope.generateUidIdentifier(
        "marko_componentType",
      );
      const templateIdentifier =
        path.scope.generateUidIdentifier("marko_template");
      const rendererIdentifier = importNamed(
        file,
        `marko/src/runtime/${isHTML ? "html" : "vdom"}/index.js`,
        "f",
        "marko_renderer",
      );
      const templateRendererMember = t.memberExpression(
        templateIdentifier,
        t.identifier("_"),
      );
      const templateMetaMember = t.memberExpression(
        templateIdentifier,
        t.identifier("meta"),
      );

      if (markoOpts.writeVersionComment) {
        path.addComment(
          "leading",
          ` Compiled using marko@${markoPkg.version} - DO NOT EDIT`,
          true,
        );
      }

      const runtimeTemplateIdentifier = path.scope.generateUidIdentifier("t");

      path.unshiftContainer(
        "body",
        [
          path.node.extra?.needsCompat &&
            t.importDeclaration(
              [],
              t.stringLiteral(
                `marko/${markoOpts.optimize ? "dist" : "src"}/runtime/helpers/tags-compat/${
                  markoOpts.output === "html" ? "html" : "dom"
                }${markoOpts.optimize ? "" : "-debug"}.${markoOpts.modules === "esm" ? "mjs" : "js"}`,
              ),
            ),
          t.importDeclaration(
            [t.importSpecifier(runtimeTemplateIdentifier, t.identifier("t"))],
            t.stringLiteral(
              `marko/${markoOpts.optimize ? "dist" : "src"}/runtime/${
                isHTML ? "html" : "vdom"
              }/${markoOpts.hot ? "hot-reload.js" : "index.js"}`,
            ),
          ),
          t.variableDeclaration("const", [
            t.variableDeclarator(
              componentTypeIdentifier,
              t.stringLiteral(meta.id),
            ),
            t.variableDeclarator(
              templateIdentifier,
              t.callExpression(runtimeTemplateIdentifier, [
                componentTypeIdentifier,
              ]),
            ),
          ]),
          includeMetaInSource &&
            t.expressionStatement(
              t.assignmentExpression(
                "=",
                t.memberExpression(templateIdentifier, t.identifier("path")),
                t.identifier("__filename"),
              ),
            ),
          t.exportDefaultDeclaration(templateIdentifier),
        ].filter(Boolean),
      );

      path.pushContainer(
        "body",
        [
          !isHTML &&
            t.expressionStatement(
              t.callExpression(
                importNamed(
                  file,
                  "marko/src/runtime/components/registry.js",
                  "r",
                  "marko_registerComponent",
                ),
                [
                  componentTypeIdentifier,
                  t.arrowFunctionExpression(
                    [],
                    componentBrowserFile && !state.implicitSplitComponent
                      ? importDefault(
                          file,
                          resolveRelativePath(file, componentBrowserFile),
                          "marko_split_component",
                        )
                      : templateIdentifier,
                  ),
                ],
              ),
            ),
          t.variableDeclaration("const", [
            t.variableDeclarator(componentIdentifier, componentClass),
          ]),
        ].filter(Boolean),
      );

      const templateRenderOptionsProps = [
        t.objectProperty(t.identifier("t"), componentTypeIdentifier),
      ];

      if (!meta.component) {
        templateRenderOptionsProps.push(
          t.objectProperty(t.identifier("i"), t.booleanLiteral(true)),
        );
      }

      if (componentBrowserFile) {
        templateRenderOptionsProps.push(
          t.objectProperty(t.identifier("s"), t.booleanLiteral(true)),
        );
      }

      if (!markoOpts.optimize) {
        templateRenderOptionsProps.push(
          t.objectProperty(t.identifier("d"), t.booleanLiteral(true)),
        );
      }

      let inputName = "input";

      if (state.implicitSplitComponent && isHTML) {
        inputName = path.scope.generateUid(inputName);
        renderBlock.unshiftContainer(
          "body",
          t.variableDeclaration("const", [
            t.variableDeclarator(
              t.identifier("input"),
              t.callExpression(
                importDefault(
                  file,
                  "marko/src/runtime/helpers/skip-serialize.js",
                  "marko_skip_serialize",
                ),
                [t.identifier(inputName)],
              ),
            ),
          ]),
        );
      }

      let rendererAssignment = t.assignmentExpression(
        "=",
        templateRendererMember,
        t.callExpression(rendererIdentifier, [
          t.functionExpression(
            null,
            [
              t.identifier(inputName),
              t.identifier("out"),
              file._componentDefIdentifier,
              file._componentInstanceIdentifier,
              t.identifier("state"),
              t.identifier("$global"),
            ],
            renderBlock.node,
          ),
          t.objectExpression(templateRenderOptionsProps),
          componentIdentifier,
        ]),
      );

      if (!isHTML && componentBrowserFile && !state.implicitSplitComponent) {
        rendererAssignment = t.assignmentExpression(
          "=",
          t.memberExpression(
            importDefault(
              file,
              resolveRelativePath(file, componentBrowserFile),
              "marko_split_component",
            ),
            t.identifier("renderer"),
          ),
          rendererAssignment,
        );
      }

      path.pushContainer("body", t.expressionStatement(rendererAssignment));

      renderBlock.remove();

      if (!isHTML) {
        path.pushContainer(
          "body",
          t.expressionStatement(
            t.assignmentExpression(
              "=",
              t.memberExpression(templateIdentifier, t.identifier("Component")),
              t.callExpression(
                importDefault(
                  file,
                  "marko/src/runtime/components/defineComponent.js",
                  "marko_defineComponent",
                ),
                [componentIdentifier, templateRendererMember],
              ),
            ),
          ),
        );
      }

      if (includeMetaInSource) {
        const metaObject = t.objectExpression([
          t.objectProperty(t.identifier("id"), componentTypeIdentifier),
        ]);

        if (meta.component) {
          metaObject.properties.push(
            t.objectProperty(
              t.identifier("component"),
              t.stringLiteral(meta.component),
            ),
          );
        }

        if (meta.deps.length) {
          metaObject.properties.push(
            t.objectProperty(
              t.identifier("deps"),
              parseExpression(file, JSON.stringify(meta.deps)),
            ),
          );
        }

        if (meta.tags.length) {
          metaObject.properties.push(
            t.objectProperty(
              t.identifier("tags"),
              t.arrayExpression(meta.tags.map((tag) => t.stringLiteral(tag))),
            ),
          );
        }

        path.pushContainer(
          "body",
          t.expressionStatement(
            t.assignmentExpression("=", templateMetaMember, metaObject),
          ),
        );
      }

      optimizeHTMLWrites(path);
    },
  },
};

/**
 * Records what crosses into a Tags child so the page entry can link the client
 * side of the boundary: anything passed at all is revived through the compat
 * layer, and a direct function attribute is hoisted into this module and
 * registered for resume, so the module itself has to load — a split component's
 * browser file is not enough.
 */
function markInteropBoundary(file, tag) {
  const extra = (file.path.node.extra ??= {});
  extra.needsCompat = true;

  if (!extra.resumesClassFns) {
    for (const attr of tag.get("attributes")) {
      const value = attr.isMarkoAttribute() && attr.get("value");
      if (
        value &&
        (value.isFunctionExpression() || value.isArrowFunctionExpression())
      ) {
        extra.resumesClassFns = true;
        break;
      }
    }
  }

  if (
    tag.node.body.body.length ||
    tag.node.attributeTags.length ||
    tag.node.attributes.some(isRevivedAttr)
  ) {
    extra.resumesCompat = true;
  }
}

// A literal cannot be a Class renderer or a handler the Tags side revives, so
// passing one does not pull the compat layer into the page entry.
function isRevivedAttr(attr) {
  return (
    !t.isMarkoAttribute(attr) ||
    !!attr.arguments?.length ||
    !t.isLiteral(attr.value) ||
    t.isTemplateLiteral(attr.value)
  );
}

function isRenderContent({ node }) {
  return /^Marko/.test(node.type) && !node.static;
}

function resolveRelativeTagEntry(file, tagDef) {
  // TODO: support transform and other entries.
  const entry = tagDef.template || tagDef.renderer;
  return entry && resolveRelativePath(file, entry, tagDef);
}

function getClassHydrationMode(file, visited = new Set()) {
  const fileName = file.filename;
  const meta = file.metadata.marko;

  const extra = (file.ast.program.extra ??= {});
  if (Object.hasOwn(extra, "classHydration")) {
    return extra.classHydration;
  }

  if (visited.has(fileName)) {
    return;
  }

  visited.add(fileName);

  // A legacy `w-bind` widget can register through a dependency instead of `component`.
  if (meta.component || meta.widgetBind) {
    return (extra.classHydration = CLASS_HYDRATION_SELF);
  }

  // A Tags template records interactivity on its program, not in metadata;
  // it hydrates itself, so a Class ancestor has to keep the boundary.
  if (extra.isInteractive) {
    extra.hydratesTags = true;
    return (extra.classHydration = CLASS_HYDRATION_SELF);
  }

  let mode;
  for (const tag of meta.tags) {
    if (tag.endsWith(".marko")) {
      const childFile = loadFileForImport(file, tag);
      if (childFile && getClassHydrationMode(childFile, visited)) {
        mode = CLASS_HYDRATION_DESCENDANT;
        // A Tags descendant resumes through this boundary, which a Tags
        // ancestor has to keep alive; a Class one hydrates on its own.
        if (childFile.ast.program.extra?.hydratesTags) {
          extra.hydratesTags = true;
          break;
        }
      }
    }
  }

  return mode && (extra.classHydration = mode);
}
