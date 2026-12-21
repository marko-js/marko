// tags/child.marko
const $template$2 = "<button>press</button>";
const $walks$2 = " b";
const $setup__script$1 = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.getRef();
}));
const $setup$2 = $setup__script$1;
const $input$2 = ($scope, input) => $getRef$1($scope, input.getRef);
const $getRef$1 = /*@__PURE__*/ _const("getRef");
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$2, " b", $setup$2, $input$2);

// tags/keeper.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function refOf(rest) {
	return rest.getRef();
}
const $ref = /*@__PURE__*/ _const("ref");
const $rest = ($scope, rest) => $ref($scope, refOf(rest));
const $setup__script = _script("__tests__/tags/keeper.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$scope.ref().textContent = "kept";
}));
const $setup$1 = $setup__script;
const $label = ($scope, label) => _text($scope["#text/1"], label);
const $input$1 = ($scope, input) => {
	$rest($scope, (({ label, ...rest }) => rest)(input));
	$label($scope, input.label);
};
var keeper_default = /*@__PURE__*/ _template("__tests__/tags/keeper.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<div></div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
const $el_getter = _el_resume("__tests__/template.marko/getter/el#0", "#div/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_keep = ($scope, input_keep) => $dynamicTag($scope, input_keep ? keeper_default : child_default, ($_) => ({
	label: "keep",
	getRef: $getRef($scope)
}));
const $input = ($scope, input) => $input_keep($scope, input.keep);
const $getRef = ($scope) => function() {
	return $el_getter($scope);
};
_resumed["__tests__/template.marko/fn/$getRef#1"] = $getRef;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);
