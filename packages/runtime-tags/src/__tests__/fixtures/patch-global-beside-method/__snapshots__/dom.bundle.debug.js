// tags/child.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $pattern2 = ($scope, $pattern) => {
	_text($scope["#text/0"], $pattern.theme);
	$read($scope, $pattern.read);
};
const $read__script = _script_patch(_filled_id("__tests__/tags/child.marko/effect/read#1 read"), ($scope) => console.log($scope.read()));
const $read = /*@__PURE__*/ _const("read", $read__script);
const $input_value__$global_theme = /*@__PURE__*/ _fill_global("__tests__/tags/child.marko/global/$global_theme#2", /*@__PURE__*/ _global_or(4, ($scope) => $pattern2($scope, {
	theme: _debug_global_read($scope.$global, "theme"),
	read: $themeRead($scope)
})), "theme");
const $input_value$1 = /*@__PURE__*/ _const("input_value", $input_value__$global_theme);
const $input$1 = ($scope, input) => $input_value$1($scope, input.value);
const $themeRead = ($scope) => function() {
	return $scope.input_value;
};
_resumed[_filled_id("__tests__/tags/child.marko/fn/$themeRead#0 input_value")] = $themeRead;
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "D l", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&`)("D l");
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/6", ($scope) => _text($scope["#text/1"], $scope.count)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_value = ($scope, input_value) => $input_value$1($scope["#childScope/2"], input_value);
const $input = ($scope, input) => $input_value($scope, input.value);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);
