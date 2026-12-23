// tags/field.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $value = /*@__PURE__*/ _const("value", ($scope) => {
	_text($scope["#text/0"], $scope.value);
	$input_value($scope, $scope.value);
});
const $input_value = ($scope) => _return($scope, $scope.value);
const $input = ($scope, input) => $value($scope, input.value);
var field_default = /*@__PURE__*/ _template("__tests__/tags/field.marko", $template$1, "D l", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>+</button>${_w0}<p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b0${_w0}&D l`)("D l");
const $count = /*@__PURE__*/ _let("count/4", ($scope) => $value($scope["#childScope/1"], $scope.count));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	_var($scope, "#childScope/1", $current);
	$count($scope, 0);
	$setup__script($scope);
}
const $current = _var_resume("__tests__/template.marko/var/current#0", ($scope, current) => _text($scope["#text/3"], current));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
