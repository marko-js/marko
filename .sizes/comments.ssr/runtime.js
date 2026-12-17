// size: 2287 (min) 1162 (brotli)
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
let delegate = (type, handler) =>
  (handler[1 + type] ||= (document.addEventListener(type, handler, !0), 1 + type));
let isScheduled;
let channel;
let _resumed = {};
let curRenders;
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
  for (; target;)
    (target[1 + ev.type]?.(ev, target),
      (target = ev.bubbles && !ev.cancelBubble && target.parentNode));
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
function init(runtimeId = "M", embed) {
  if (curRenders) return;
  curRenders = self[runtimeId] ||= {};
  let ids = Object.keys(curRenders);
  curRenders.$ = initRender;
  for (let renderId of ids) initRender(renderId)();
  function initRender(renderId) {
    let render = curRenders[renderId],
      scopeLookup = {
        0: {
          runtimeId,
          renderId,
        },
      },
      getScope = (id) => scopeLookup[+id || 0] || initScope(+id),
      initScope = (id, scope = {}) => (
        (scopeLookup[id] = scope),
        (scope.L = id),
        (scope.H ??= 1),
        (scope.$ = scopeLookup[0]),
        scope
      ),
      serializeContext = (partials, registryId) => {
        if (!Array.isArray(partials))
          return registryId ? _resumed[registryId](getScope(partials)) : getScope(partials);
        let scopeId = 0;
        for (let partial of partials)
          typeof partial == "number"
            ? (scopeId += partial)
            : (scopeLookup[scopeId] && (partial = Object.assign(scopeLookup[scopeId], partial)),
              scopeId && initScope(scopeId, partial),
              scopeId++);
      },
      nextToken = (_) =>
        (lastToken = visitText.slice(
          lastTokenIndex,
          (lastTokenIndex = visitText.indexOf(" ", lastTokenIndex) + 1 || visitText.length + 1) - 1,
        )),
      processResumes = (resumes, effects) => {
        let i = 0,
          serialized;
        for (; i < resumes.length; i++)
          if (((serialized = resumes[i]), typeof serialized == "string"))
            for (lastTokenIndex = 0, visitText = serialized; nextToken();)
              /\D/.test(lastToken)
                ? (lastEffect = _resumed[lastToken])
                : effects.push(lastEffect, getScope(lastToken));
          else (serialized = serialized(serializeContext)) && serializeContext(serialized);
        return ((resumes.length -= i), i);
      },
      lastEffect,
      visit,
      visitText,
      visitType,
      visitScope,
      lastToken,
      lastTokenIndex,
      resume = (effects) => {
        render.r && processResumes(render.r, effects);
        let retained = 0;
        for (visit of render.v)
          ((lastTokenIndex = render.i.length),
            (visitText = visit.data),
            (visitType = visitText[lastTokenIndex++]),
            (visitScope = getScope(nextToken())),
            (visitScope[nextToken()] =
              visitType === "%"
                ? visit.parentNode.insertBefore(new Text(), visit)
                : visit.previousSibling));
        return ((render.v.length = retained), render.w || (render.m = null), effects);
      };
    return (
      (serializeContext._ = _resumed),
      (render.m = (effects) => {
        try {
          runEffects(resume([]));
        } finally {
        }
      })
    );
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
