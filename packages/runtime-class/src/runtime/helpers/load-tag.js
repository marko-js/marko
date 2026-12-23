"use strict";

var flushHereAndAfter = require("../../core-tags/core/__flush_here_and_after__");
var initComponents = require("../../core-tags/components/init-components-tag");
var awaitReorderer = require("../../core-tags/core/await/reorderer-renderer");
var escapeScript = require("../html/helpers/escape-script-placeholder");
var FLAG_WILL_RERENDER_IN_BROWSER = 1;
var DEFAULT_RUNTIME_ID = "M";
var kAssets = Symbol();
var kBlockIndex = Symbol();
var kDeferIndex = Symbol();
var kDoctype = Symbol();
var flushInput = { renderBody: flush };
var flushBeforeInput = {
  renderBody: function (out) {
    if (!out.global[kDoctype]) flush(out);
  },
};

exports.withPageAssets = function withPageAssets(
  typeId,
  template,
  runtime,
  runtimeId,
) {
  return createFacade(template, function (input, out) {
    var g = out.global;
    if (runtimeId) {
      // eslint-disable-next-line no-constant-condition
      if ("MARKO_DEBUG") {
        if (g.runtimeId !== DEFAULT_RUNTIME_ID && g.runtimeId !== runtimeId) {
          throw new Error(
            '$global.runtimeId ("' +
              g.runtimeId +
              '") conflicts with the runtimeId this entry was compiled with ("' +
              runtimeId +
              '").',
          );
        }
      }

      // The client half of the runtimeId contract is baked into the
      // compiled browser entry, so the compiled value must win for the
      // halves to agree.
      g.runtimeId = runtimeId;
    }
    var hasAssets = !!g[kAssets];
    var key = out.___assignedKey;
    var def = out.___assignedComponentDef;
    var component = def && def.___component;
    addAsset(g, typeId, runtime);

    if (hasAssets) {
      if (willRerender(def)) {
        out.bf(key + "s", component, true);
        flush(out);
        out.ef();
      } else {
        flush(out);
      }
    } else if (!out.isSync()) {
      flushHereAndAfter(flushBeforeInput, out);
    }

    template._(input, out);

    if (!hasAssets) {
      // A partial-document page (no `<body>`) misses the tags `<body>` injects,
      // so emit them here for hydration state + `<await>` reorder (no-op if present).
      initComponents(input, out);
      awaitReorderer(input, out);

      // Nothing ends a sync render, so the flush reserved above would never run.
      if (out.isSync()) flush(out);
    }
  });
};

// Its importer passes the bundler's resolver, so it resolves on a page of either
// API, whichever page entry rendered. Only its tag renders it, reading the template
// as it renders: an import cycle may not have evaluated that module yet.
exports.withLoadAssets = function withLoadAssets(
  typeId,
  getTemplate,
  assetFlush,
  triggers,
) {
  return {
    _: function (input, out) {
      var key = out.___assignedKey;
      var def = out.___assignedComponentDef;

      if (willRerender(def)) {
        out.bf(key + "s", def.___component, true);
        writeLoadAsset(out, typeId, assetFlush, triggers);
        out.ef();
        out.bf(key, def.___component, true);
        getTemplate()._(input, out);
        out.ef();
      } else {
        writeLoadAsset(out, typeId, assetFlush, triggers);
        getTemplate()._(input, out);
      }
    },
  };
};

// Within Tags content the Tags writer places it apart from what a `@catch` drops,
// and leaves the page's own entry to the page.
function writeLoadAsset(out, typeId, assetFlush, triggers) {
  var tagsCompat = exports.___tagsCompat;
  if (tagsCompat && tagsCompat.getChunk()) {
    tagsCompat.writeLoadAsset(typeId, assetFlush, triggers);
  } else {
    addAsset(out.global, typeId, assetFlush, triggers);
    flush(out);
  }
}

function createFacade(template, render) {
  // Under hot reload the template's `_` is an accessor, which a normal
  // assignment through the facade's prototype chain would invoke (storing
  // the wrapped render as the template's own render fn), so the facade's
  // render is defined as an own property instead.
  return Object.create(template, { _: { value: render } });
}

exports.flushHead = function flushHead(out) {
  if (out.global[kAssets]) {
    flush(out);
  }
};

// Assets no head or body takes go here instead of ahead of the page, where they
// would put the document in quirks mode.
exports.flushDoctype = function flushDoctype(out) {
  if (out.global[kAssets] && !out.isSync()) {
    out.global[kDoctype] = true;
    flushHereAndAfter(flushInput, out);
  }
};

function willRerender(def) {
  return def && def.___flags & FLAG_WILL_RERENDER_IN_BROWSER ? true : false;
}

function flush(out) {
  var g = out.global;
  var result = "";
  var assets = g[kAssets];
  var length = assets.length;
  var bi = g[kBlockIndex];
  var di = g[kDeferIndex];

  for (; bi < length; bi++) {
    result += assets[bi].flush(g, "block", assets[bi].id);
  }

  for (; di < length; di++) {
    var asset = assets[di];
    var deferHTML = asset.flush(g, "defer", asset.id);
    if (asset.triggers) {
      if (deferHTML) out.script(triggerScript(deferHTML, asset.triggers));
    } else {
      result += deferHTML;
    }
  }

  g[kBlockIndex] = bi;
  g[kDeferIndex] = di;
  out.write(result);
}

function addAsset(g, id, assetFlush, triggers) {
  var assets = g[kAssets];
  if (!assets) {
    g[kAssets] = [{ id: id, flush: assetFlush, triggers: triggers }];
    g[kBlockIndex] = g[kDeferIndex] = 0;
  } else if (
    !assets.find(function (a) {
      return a.id === id;
    })
  ) {
    assets.push({ id: id, flush: assetFlush, triggers: triggers });
  }
}

function triggerScript(html, triggers) {
  var htmlStr = escapeScript(JSON.stringify(html));
  var exprs = triggers.map(function (trigger) {
    var options = trigger.options && toObjectExpression(trigger.options);
    switch (trigger.type) {
      case "visible":
        return (
          "(e=>e&&new IntersectionObserver((e,i)=>e.some(e=>e.isIntersecting)&&i.disconnect()+l()" +
          (options ? "," + options : "") +
          ").observe(e))(document.querySelector(" +
          JSON.stringify(trigger.selector) +
          ")||l())"
        );
      case "idle":
        return (
          "(self.requestIdleCallback||l)(l" +
          (options ? "," + options : "") +
          ")"
        );
      case "media":
        return (
          '(m=>m.matches?l():m.addEventListener("change",l,{once:1}))(matchMedia(' +
          JSON.stringify(trigger.selector) +
          "))"
        );
      default:
        return (
          '(e=>e?.addEventListener("' +
          trigger.type.slice("on-".length) +
          '",l,{once:1}))(document.querySelector(' +
          JSON.stringify(trigger.selector) +
          ")||l())"
        );
    }
  });
  return (
    "((p,h,d,l=$=>d||p.after(new Range().createContextualFragment(d=h)))=>" +
    (exprs.length > 1 ? "{" + exprs.join(";") + "}" : exprs[0]) +
    ")(document.currentScript," +
    htmlStr +
    ")"
  );
}

function toObjectExpression(options) {
  var result = "{";
  var sep = "";
  for (var key in options) {
    if (Object.prototype.hasOwnProperty.call(options, key)) {
      result += sep + JSON.stringify(key) + ":" + JSON.stringify(options[key]);
      sep = ",";
    }
  }
  return result + "}";
}
