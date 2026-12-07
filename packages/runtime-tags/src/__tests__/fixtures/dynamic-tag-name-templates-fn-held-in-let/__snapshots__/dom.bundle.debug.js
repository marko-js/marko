// tags/child.marko
const $template$2 = "<button>press</button>";
const $walks$2 = " b";
const $setup__script$1 = _script("__tests__/tags/child.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.getRef();
}));
const $setup$2 = $setup__script$1;
const $input$2 = ($scope, input) => $getRef$1($scope, input.getRef);
const $getRef$1 = /*@__PURE__*/ _const("getRef");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, " b", $setup$2, $input$2);

// tags/keeper.marko
const $template$1 = "<button>keep</button>";
const $walks$1 = " b";
const $ref = /*@__PURE__*/ _const("ref");
const $held = /*@__PURE__*/ _let("held/4", ($scope) => $ref($scope, $scope.held()));
const $input_getRef = $held;
const $setup__script = _script("__tests__/tags/keeper.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "kept";
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => $input_getRef($scope, input.getRef);
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$1, " b", $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
const $el_getter = _el_resume("__tests__/template.marko_0_#div#0", "#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_keep = ($scope, input_keep) => $dynamicTag($scope, input_keep ? keeper_default : child_default, ($_) => ({ getRef: $getRef($scope) }));
const $input = ($scope, input) => $input_keep($scope, input.keep);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko_0/getRef"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
