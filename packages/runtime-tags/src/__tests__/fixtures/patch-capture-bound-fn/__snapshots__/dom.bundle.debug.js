// tags/child.marko
const $template$1 = "<button><!>: <!></button>";
const $walks$1 = " D%c%l";
const $shown = _let("shown/6", ($scope) => _text($scope["#text/2"], $scope.shown));
const $setup__script = _script("__tests__/tags/child.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$shown($scope, $scope.input.fn());
}));
function $setup$1($scope) {
	$shown($scope, "none");
	$setup__script($scope);
}
const $input$1 = /*@__PURE__*/ _const("input", ($scope) => _text($scope["#text/1"], $scope.input.label));
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => $input$1($scope["#childScope/0"], {
	fn: $fn($scope),
	label: $scope.input_label
}));
const $input = ($scope, input) => $input_label($scope, input.label);
const $fn = ($scope) => () => $scope.input_label;
_resumed[_filled_id("__tests__/template.marko/fn/$fn#0 input_label")] = $fn;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
