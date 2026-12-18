var beginComponent = require("@internal/components-beginComponent");
var endComponent = require("@internal/components-endComponent");
var registry = require("@internal/components-registry");
var rendererContext = require("../components/renderer-context");
var getRendererContext = rendererContext.___getRendererContext;
var resolveComponentKey = rendererContext.___resolveComponentKey;

module.exports = function createRendererFunc(
  templateRenderFunc,
  componentProps,
  renderingLogic,
) {
  var typeName = componentProps.t;
  var isSplit = componentProps.s === true;
  var isImplicitComponent = componentProps.i === true;

  // eslint-disable-next-line no-constant-condition
  if ("MARKO_DEBUG") {
    if (!componentProps.d) {
      throw new Error(
        "Component was compiled in a different NODE_ENV than the Marko runtime is using.",
      );
    }
  } else if (componentProps.d) {
    throw new Error("Runtime/NODE_ENV Mismatch");
  }

  return function renderer(input, out) {
    var context = getRendererContext(out);
    var parent = context.___componentDef;
    var owner = out.___assignedComponentDef;
    var key = out.___assignedKey;
    var id = parent
      ? key == null
        ? parent.___nextComponentId()
        : resolveComponentKey(key.toString(), parent)
      : context.___globalContext.___nextComponentId();

    var component = registry.___createComponent(
      renderingLogic,
      id,
      input,
      out,
      typeName,
      parent ? out.___assignedCustomEvents : undefined,
      owner && owner.id,
    );
    var def = beginComponent(
      context,
      component,
      key,
      owner,
      isSplit,
      isImplicitComponent,
    );
    templateRenderFunc(
      component.___updatedInput,
      out,
      def,
      component,
      component.___rawState,
      out.global,
    );
    endComponent(out, def);
    context.___componentDef = parent;
  };
};
