// size: 2434 (min) 1234 (brotli)
// packages/runtime-tags/dist/dom.mjs
let decodeAccessor = (num) => (num + (num < 26 ? 10 : num < 962 ? 334 : 11998)).toString(36);
let rendering;
let runId = 2;
let pendingEffects = [];
let pendingRenders = [];
let queuePendingRender = (render) => {
  let i = pendingRenders.length;
  for (; i;) {
    let parentIndex = (i - 1) >> 1,
      parent = pendingRenders[parentIndex];
    if (render.a - parent.a >= 0) break;
    ((pendingRenders[i] = parent), (i = parentIndex));
  }
  pendingRenders[i] = render;
};
let runEffects = (effects) => {
  for (let i = 0; i < effects.length;) effects[i++](effects[i++]);
};
let runRender = (render) => {
  render.c(render.b, render.d);
};
let catchEnabled;
let additionalHandlers;
let delegate = (type, handler) =>
  (handler[1 + type] ||= (document.addEventListener(type, handler, !0), 1 + type));
let isScheduled;
let channel;
let _resumed = {};
let curRenders;
let readyIds;
function isNotNullishOrFalse(value) {
  return value != null && value !== !1;
}
function queueRender(scope, signal, signalKey, value, scopeKey = scope.L) {
  let render;
  if (signalKey >= 0 && (render = scope[signalKey])) {
    if (((render.d = value), render.e === runId || catchEnabled)) return;
    render.e = runId;
  } else
    ((render = {
      a: scopeKey * 1e6 + signalKey,
      b: scope,
      c: signal,
      d: value,
      e: runId,
    }),
      signalKey >= 0 && (scope[signalKey] = render));
  queuePendingRender(render);
}
function queueEffect(scope, fn) {
  pendingEffects.push(fn, scope);
}
function run() {
  let effects = pendingEffects;
  try {
    ((rendering = 1), runRenders());
  } finally {
    (runId++, (rendering = 0), (pendingRenders = []), (pendingEffects = []));
  }
  runEffects(effects);
}
function runRenders(renders = pendingRenders) {
  for (; renders.length;) {
    let render = renders[0],
      item = renders.pop(),
      length = renders.length;
    if (length) {
      let i = 0,
        child;
      for (
        ;
        (child = i * 2 + 1) < length &&
        (child + 1 < length && renders[child + 1].a - renders[child].a < 0 && child++,
        !(renders[child].a - item.a >= 0));
      )
        ((renders[i] = renders[child]), (i = child));
      renders[i] = item;
    }
    runRender(render);
  }
}
function _on(element, type, handler) {
  element[delegate(type, handleDelegated)] = handler || null;
}
function handleDelegated(ev) {
  let target = !rendering && ev.target;
  for (; target;) {
    if ((target[1 + ev.type]?.(ev, target), additionalHandlers));
    target = ev.bubbles && !ev.cancelBubble && target.parentNode;
  }
}
function schedule() {
  isScheduled || ((isScheduled = 2), queueMicrotask(flush));
}
function flush() {
  (--isScheduled && requestAnimationFrame(triggerMacroTask), run());
}
function triggerMacroTask() {
  (channel || ((channel = new MessageChannel()), (channel.port1.onmessage = flush)),
    channel.port2.postMessage(0));
}
function _let(id, fn) {
  let valueAccessor = decodeAccessor(id);
  return (scope, value) => (
    rendering
      ? scope.H === runId && ((scope[valueAccessor] = value), fn?.(scope))
      : (scope[valueAccessor] !== value || !(valueAccessor in scope)) &&
        ((scope[valueAccessor] = value), fn) &&
        (schedule(), queueRender(scope, fn, id)),
    value
  );
}
function _script(id, fn) {
  return ((_resumed[id] = fn), (scope) => queueEffect(scope, fn));
}
function init(runtimeId = "M") {
  if (curRenders) return;
  let renders = self[runtimeId],
    defineRuntime = (desc) => Object.defineProperty(self, runtimeId, desc),
    initRuntime = (renders) =>
      defineRuntime({
        value: (curRenders = (renderId) => {
          let render = (curRenders[renderId] = renders[renderId] || renders(renderId)),
            walk = render.w,
            scopeLookup = {},
            getScope = (id) =>
              scopeLookup[id] || (+id ? initScope((scopeLookup[id] = { L: +id })) : initGlobal()),
            initGlobal = (_) =>
              (scopeLookup[0] ||= {
                runtimeId,
                renderId,
              }),
            initScope = (scope) => ((scope.H ??= 1), (scope.$ = initGlobal()), scope),
            applyScopes = (partials) => {
              let scopeId = partials[0];
              for (let i = 1; i < partials.length; i++) {
                let partial = partials[i];
                typeof partial == "number"
                  ? (scopeId += partial)
                  : (scopeId
                      ? initScope(
                          Object.assign(
                            (scopeLookup[scopeId] ||= ((partial.L = scopeId), partial)),
                            partial,
                          ),
                        )
                      : Object.assign(initGlobal(), partial),
                    scopeId++);
              }
            },
            serializeContext = (data, registryId) =>
              typeof data == "number"
                ? registryId
                  ? _resumed[registryId](getScope(data))
                  : getScope(data)
                : applyScopes(data),
            nextToken = (_) =>
              (lastToken = visitText.slice(
                lastTokenIndex,
                (lastTokenIndex =
                  visitText.indexOf(" ", lastTokenIndex) + 1 || visitText.length + 1) - 1,
              )),
            processResumes = (resumes = [], effects) => {
              let i = 0;
              for (; i < resumes.length; i++) {
                let serialized = resumes[i];
                if (typeof serialized == "string")
                  for (lastTokenIndex = 0, visitText = serialized; nextToken();)
                    /\D/.test(lastToken)
                      ? (lastEffect = _resumed[lastToken])
                      : effects.push(lastEffect, getScope(lastToken));
                else (serialized = serialized(serializeContext)) && applyScopes(serialized);
              }
              return (resumes.splice(0, i), i);
            },
            lastEffect,
            visits,
            visit,
            visitText,
            visitType,
            visitScope,
            lastToken,
            lastTokenIndex;
          return (
            (serializeContext._ = _resumed),
            (render.m = (effects) => {
              if ((processResumes(render.r, effects), readyIds));
              let retained = 0;
              for (visit of (visits = render.v))
                ((lastTokenIndex = render.i.length),
                  (visitText = visit.data),
                  (visitType = visitText[lastTokenIndex++]),
                  (visitScope = getScope(nextToken())),
                  (visitScope[nextToken()] =
                    visitType === "%"
                      ? visit.parentNode.insertBefore(new Text(), visit)
                      : visit.previousSibling));
              return ((visits.length = retained), effects);
            }),
            (render.w = (_) => {
              (walk(), runResumeEffects(render));
            }),
            render
          );
        }),
      });
  if (renders) {
    initRuntime(renders);
    for (let renderId in renders) runResumeEffects(curRenders(renderId));
  } else
    defineRuntime({
      configurable: !0,
      set: initRuntime,
    });
}
function runResumeEffects(render) {
  try {
    runEffects(render.m([]));
  } finally {
  }
}
function _to_text(value) {
  return value || value === 0 ? value + "" : "";
}
function _attr(element, name, value) {
  setAttribute(element, name, normalizeAttrValue(value));
}
function setAttribute(element, name, value) {
  element.getAttribute(name) != value &&
    (value == null ? element.removeAttribute(name) : element.setAttribute(name, value));
}
function _text(node, value) {
  let normalizedValue = _to_text(value);
  node.data !== normalizedValue && (node.data = normalizedValue);
}
function normalizeAttrValue(value) {
  if (isNotNullishOrFalse(value)) return value === !0 ? "" : value + "";
}
