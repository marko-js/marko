const {
  ___getInitComponentsCodeForDefs,
  ___addComponentsFromContext,
} = require("@internal/components-entry");
const {
  ___getComponentsContext,
} = require("../../components/ComponentsContext");
const createRenderer = require("../../components/renderer");
const defaultCreateOut = require("../../createOut");
const dynamicTag5 = require("../dynamic-tag");

// Bound in `p` so entry files (html / html-debug, cjs / esm) just re-export `f`.
let registerClassFunction;

exports.f = (id, fn, component, out) =>
  registerClassFunction(out.global, id, fn, component.id);

exports.p = function (htmlCompat) {
  registerClassFunction = htmlCompat.registerClassFunction;
  require("../load-tag").___tagsCompat = htmlCompat;
  const writersByGlobal = new WeakMap();
  const boundaryModeByRenderer = new WeakMap();
  const isMarko5 = (fn) => !htmlCompat.isRenderer(fn);
  const writeClassAPIResultToTagsAPI = ({ out }) => {
    const { writer } = out._state;
    htmlCompat.write(writer._content);
    htmlCompat.writeScript(writer._scripts);
    writer._content = writer._scripts = "";
    if (writer._data?.reorders) {
      htmlCompat.deferReorders(writer._data.reorders);
    }
    if (writer._data?.chunks) {
      htmlCompat.appendChunks(writer._data.chunks);
    }

    if (out.___components) {
      let writers = writersByGlobal.get(out.global);
      if (!writers) {
        writersByGlobal.set(
          out.global,
          (writers = { classAPI: [], tagsAPI: [] }),
        );
      }
      ___addComponentsFromContext(out.___components, writers.classAPI);
    }
  };
  // Returns the html of the reorders the flush streams, for the caller to write
  // ahead of the scripts that move them into place.
  const flushScripts = ($global, flushDefs, chunks, reorders, final) => {
    let html = "";
    let scripts = "";
    const writers = writersByGlobal.get($global);
    if (!writers) return { html, scripts };

    const { classAPI, tagsAPI } = writers;
    let componentDefs = flushDefs;

    if (classAPI.length) {
      componentDefs = flushDefs ? flushDefs.concat(classAPI) : classAPI;
      writers.classAPI = [];
    }

    // Component scopes, then the tags content in the class html this flush writes.
    let chunk = htmlCompat.joinChunks(
      chunks ? tagsAPI.concat(chunks) : tagsAPI,
    );
    // Emptied in place: a render still pending holds this list to add to it.
    tagsAPI.length = 0;

    if (componentDefs?.length) {
      // Serializing a bridged handler registers a tags scope, so it needs a chunk:
      // this flush's, else the one rendering, else a new one for a direct render.
      const live = chunk || htmlCompat.getChunk();
      const target = live || htmlCompat.createChunk($global);
      scripts = htmlCompat.withChunk(target, () =>
        ___getInitComponentsCodeForDefs($global, componentDefs),
      );
      if (scripts) {
        htmlCompat.ensureState($global).walkOnNextFlush = true;
        chunk ||= live ? htmlCompat.createChunk($global) : target;
      }
    }

    // The final class flush can contain only static HTML after a tags walk.
    if (
      !chunk &&
      (reorders || (final && htmlCompat.ensureState($global).hasWalkerRuntime))
    ) {
      chunk = htmlCompat.createChunk($global);
    }

    if (chunk) {
      const flushed = htmlCompat.flushScript(chunk, reorders, final);
      html = flushed.html;
      scripts = concatScripts(flushed.scripts, scripts);
    }

    return { html, scripts };
  };

  htmlCompat.onFlush((chunk) => {
    chunk.render(() => {
      chunk.writeScript(flushScripts(chunk.boundary.state.$global).scripts);
    });
  });

  dynamicTag5.___runtimeCompat = function tagsToVdom(
    tagsRenderer,
    renderBody,
    args,
  ) {
    if (tagsRenderer ? isMarko5(tagsRenderer) : isMarko5(renderBody)) {
      return tagsRenderer;
    }

    return (input, out) => {
      if (!tagsRenderer && renderBody) {
        htmlCompat.ensureState(out.global);
        renderBody.toJSON = htmlCompat.toJSON();
      }
      TagsCompat(
        args
          ? { i: args, r: (args) => (tagsRenderer || renderBody)(...args) }
          : { i: input, r: tagsRenderer || renderBody },
        out,
      );
    };
  };

  const TagsCompatId = "tags-compat";
  const TagsCompat = createRenderer(
    function (_, out, componentDef, component) {
      // class to tags
      const $global = out.global;
      let writers = writersByGlobal.get($global);
      if (!writers) {
        writersByGlobal.set($global, (writers = { classAPI: [], tagsAPI: [] }));
        const page = $global.___clientReorderContext?.root || out;
        page.prependListener("___toString", function flush(writer) {
          const data = writer._data;
          const defs = data?.componentDefs;
          const chunks = data?.chunks;
          // Reorders queue with the html carrying the markers they replace.
          const reorders = data?.reorders;
          if (data) data.chunks = data.reorders = undefined;
          // A detached client-reorder writer forwards its own completion here.
          const final = page._state.finished;
          if (final) page.removeListener("___toString", flush);
          const flushed = flushScripts($global, defs, chunks, reorders, final);
          writer.write(flushed.html);
          if (flushed.scripts) {
            if (defs) writer._data.componentDefs = undefined;
            writer.script(flushed.scripts);
          }
        });
      }

      const input = _.i;
      const tagsRenderer = _.r;
      const willRerender = componentDef._wrr || htmlCompat.isInResumedBranch();
      out.bf("1", component, willRerender);
      htmlCompat.registerClassFunctions(input);
      // A split parent won't re-feed the child a live handler at hydration, so
      // register the child scope to let the resolver revive a bridged marker.
      htmlCompat.render(
        tagsRenderer,
        willRerender,
        out,
        component,
        input,
        writers.tagsAPI,
        !willRerender &&
          (hasBridgedClassEvent(input) ||
            htmlCompat.hasPendingClassFunctions(out.global)),
        out._state.___tagsChunk,
      );
      out.ef();
    },
    // eslint-disable-next-line no-constant-condition
    "MARKO_DEBUG"
      ? {
          t: TagsCompatId,
          i: true,
          d: true,
        }
      : {
          t: TagsCompatId,
          i: true,
        },
    {},
  );

  // The Tags runtime hands over what no Tags renderer matches: a Class template or
  // Class content becomes a Tags renderer that writes its Class output in place.
  htmlCompat.setClassAPIRenderer((tag) => {
    if (htmlCompat.isRenderer(tag)) return tag;
    const renderer5 = dynamicTag5.___getRenderer(tag);
    const renderBody5 = tag.renderBody || tag;

    if (!renderer5) {
      if (typeof renderBody5 !== "function") return;
      htmlCompat.registerRenderBody(renderBody5);
    }
    const render = (input, ...args) => {
      // tags to class
      const $global = htmlCompat.$global();
      htmlCompat.ensureState($global);
      const out = defaultCreateOut($global);
      // Class content settling later still renders within this tags content.
      out._state.___tagsChunk = htmlCompat.getChunk();
      const branchId = htmlCompat.nextScopeId();
      let forceBoundary = boundaryModeByRenderer.get(tag);

      if (renderer5) {
        const componentsContext = ___getComponentsContext(out);
        const originalInput = input;
        let customEvents;
        input = {};

        for (const key in originalInput) {
          const value = originalInput[key];
          if (/^on[-A-Z]/.test(key) && typeof value === "function") {
            (customEvents || (customEvents = [])).push([
              toCustomEventName(key),
              value,
            ]);
            forceBoundary = true;
            value.toJSON = htmlCompat.toJSON();
          } else {
            input[key === "content" ? "renderBody" : key] = value;
          }
        }

        componentsContext.___forceBoundary = forceBoundary;
        renderer5(input, out);

        const componentDef = componentsContext.___components[0];
        if (componentDef && forceBoundary) {
          const rawInput = componentDef.___component.___input;
          const { toJSON: _, ...serializeInput } = rawInput;
          componentDef.___component.___customEvents = customEvents;
          rawInput.toJSON = () => branchId;
          htmlCompat.writeSetScopeForComponent(
            branchId,
            componentDef.id,
            serializeInput,
          );
        }
      } else {
        renderBody5(out, input, ...args);
      }

      let async;
      out.once("finish", (result) => {
        if (!async) {
          async = false;
          writeClassAPIResultToTagsAPI(result);
        }
      });

      out.end();

      if (async !== false) {
        async = true;
        htmlCompat.fork(branchId, out, writeClassAPIResultToTagsAPI);
      }
    };
    // Keyed by the value, which resumes as itself for a template and as a noop for
    // content, so live content's first client render replaces the server's markup.
    htmlCompat.setRendererId(render, tag);
    return render;
  });

  return function register(id, renderer, boundaryMode) {
    // A renderer registered without "preserve" by any module keeps that mode:
    // preserving a call site that updates stops it re-rendering in the browser.
    boundaryModeByRenderer.set(
      renderer,
      boundaryModeByRenderer.get(renderer) === true || boundaryMode || true,
    );
    return htmlCompat.register(id, renderer);
  };
};

function toCustomEventName(key) {
  return key[2] === "-"
    ? key.slice(3)
    : key
        .slice(2)
        .replace(/[A-Z]/g, (m, i) => (i ? "-" : "") + m.toLowerCase());
}

function hasBridgedClassEvent(input) {
  if (input && typeof input === "object" && !Array.isArray(input)) {
    for (const key in input) {
      const value = input[key];
      if (
        Array.isArray(value) &&
        value[0] === dynamicTag5.___CLASS_EVENT_MARKER
      ) {
        return true;
      }
    }
  }
  return false;
}

function concatScripts(a, b) {
  return a ? (b ? a + ";" + b : a) : b;
}
