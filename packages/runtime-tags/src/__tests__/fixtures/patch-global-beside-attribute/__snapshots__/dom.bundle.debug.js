// tags/read.marko
const $template$2 = "<button> </button>";
const $walks$2 = " D l";
const $setup__script$1 = _script("__tests__/tags/read.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	console.log($scope.input.value());
}));
const $setup$2 = $setup__script$1;
const $input$2 = /*@__PURE__*/ _const("input", ($scope) => _text($scope["#text/1"], $scope.input.theme));
var read_default = /*@__PURE__*/ _template("__tests__/tags/read.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/child.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2);
function $setup$1($scope) {
	$setup$2($scope["#childScope/0"]);
}
const $input_value__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/child.marko_0_input_value#3_$global_theme#5", ($scope) => $input$2($scope["#childScope/0"], {
	value: $value($scope),
	theme: _debug_global_read($scope.$global, "theme")
}), 4, "theme");
const $input_value$1 = /*@__PURE__*/ _const("input_value", $input_value__$global_theme);
const $input$1 = ($scope, input) => $input_value$1($scope, input.value);
const $value = ($scope) => function() {
	return $scope.input_value;
};
_bind_resume("__tests__/tags/child.marko_0/value input_value", $value);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)($walks$1);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", ($scope) => _text($scope["#text/1"], $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/2"]);
	$count($scope, 0);
	$setup__script($scope);
}
const $input_value = ($scope, input_value) => $input_value$1($scope["#childScope/2"], input_value);
const $input = ($scope, input) => $input_value($scope, input.value);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
