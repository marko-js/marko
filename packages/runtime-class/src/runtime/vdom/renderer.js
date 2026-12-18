var copyProps = require("raptor-util/copyProps");
var invokeLifecycle =
  // eslint-disable-next-line no-constant-binary-expression
  "MARKO_DEBUG" && require("../components/invoke-lifecycle");
var componentLookup = require("@internal/components-util").___componentLookup;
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
  var onInput = renderingLogic && renderingLogic.onInput;
  var typeName = componentProps.t;
  var shouldApplySplitMixins = renderingLogic && componentProps.s === true;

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
    var componentsContext = getRendererContext(out);
    var globalComponentsContext = componentsContext.___globalContext;

    var component = globalComponentsContext.___rerenderComponent;
    var parentComponentDef = componentsContext.___componentDef;
    var ownerComponentDef = out.___assignedComponentDef;
    var key = out.___assignedKey;
    var isExisting = true;

    if (component) {
      // Only the root of a rerender receives its component directly.
      globalComponentsContext.___rerenderComponent = null;
    } else {
      var id = parentComponentDef
        ? key == null
          ? parentComponentDef.___nextComponentId()
          : resolveComponentKey(key.toString(), parentComponentDef)
        : globalComponentsContext.___nextComponentId();
      var customEvents = parentComponentDef && out.___assignedCustomEvents;

      // A null root marks the descendants of a rerender.
      if (component === null) {
        component = componentLookup[id];
        if (component && component.___type !== typeName) {
          component.destroy();
          component = undefined;
        }
      }

      if (!component) {
        isExisting = false;
        component = registry.___createComponent(typeName, id);

        if (shouldApplySplitMixins) {
          shouldApplySplitMixins = false;

          var renderingLogicProps =
            typeof renderingLogic == "function"
              ? renderingLogic.prototype
              : renderingLogic;

          copyProps(renderingLogicProps, component.constructor.prototype);
        }
      }

      // Set this flag to prevent the component from being queued for update
      // based on the new input. The component is about to be rerendered
      // so we don't want to queue it up as a result of calling `setInput()`
      component.___updateQueued = true;

      if (customEvents) {
        component.___setCustomEvents(
          customEvents,
          ownerComponentDef && ownerComponentDef.id,
        );
      }

      if (!isExisting) {
        component.___emitCreate(input, out);
      }

      input = component.___setInput(input, onInput, out);

      if (
        isExisting &&
        (component.___isDirty === false ||
          // eslint-disable-next-line no-constant-condition
          ("MARKO_DEBUG"
            ? invokeLifecycle(component, "shouldUpdate", [
                input,
                component.___state,
              ])
            : component.shouldUpdate(input, component.___state)) === false)
      ) {
        out.___preserveComponent(component);
        globalComponentsContext.___renderedComponentsById[id] = true;
        component.___reset();
        return;
      }
    }

    component.___global = out.global;
    component.___emitRender(out);
    var componentDef = beginComponent(
      componentsContext,
      component,
      key,
      ownerComponentDef,
    );

    componentDef.___isExisting = isExisting;

    templateRenderFunc(
      input,
      out,
      componentDef,
      component,
      component.___rawState,
      out.global,
    );

    endComponent(out, componentDef);
    componentsContext.___componentDef = parentComponentDef;
  };
};
