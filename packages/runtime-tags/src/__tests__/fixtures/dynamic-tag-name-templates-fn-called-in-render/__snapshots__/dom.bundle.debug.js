// tags/child.marko
const $template$1 = "<button>press</button>";
const $walks$1 = " b";
const $ref = /*@__PURE__*/ _const("ref");
const $getRef$1 = ($scope, getRef) => $ref($scope, getRef());
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "pressed";
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $getRef$1($scope, input.getRef);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
const $el_getter = _el_resume("__tests__/template.marko/getter/el#0", "#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_show = ($scope, input_show) => $dynamicTag($scope, input_show && child_default, ($_) => ({ getRef: $getRef($scope) }));
const $input = ($scope, input) => $input_show($scope, input.show);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko/fn/$getRef#1"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
