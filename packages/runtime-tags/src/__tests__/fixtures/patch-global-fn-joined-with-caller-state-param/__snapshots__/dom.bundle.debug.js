// tags/fmt-x.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $input_x__OR__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-x.marko/global/$global_brand#1", /*@__PURE__*/ _global_or(6, ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand")) + $scope.input_x)), "brand");
const $input_x__OR__fmt = /*@__PURE__*/ _or_setup("__tests__/tags/fmt-x.marko/setup/input_x+fmt#2", 5, $input_x__OR__fmt__$global_brand);
const $fmt2 = /*@__PURE__*/ _const("fmt", $input_x__OR__fmt);
function $setup$1($scope) {
	$fmt2($scope, $fmt);
}
const $input_x = /*@__PURE__*/ _const("input_x", $input_x__OR__fmt);
const $input = ($scope, input) => $input_x($scope, input.x);
function $fmt(b) {
	return b + "km";
}
_resumed["__tests__/tags/fmt-x.marko/fn/$fmt#0"] = $fmt;
var fmt_x_default = /*@__PURE__*/ _template("__tests__/tags/fmt-x.marko", $template$1, "D l", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)("D l");
const $x = /*@__PURE__*/ _fill("__tests__/template.marko/fill/x#1", /*@__PURE__*/ _fill_let("x/2", ($scope) => $input_x($scope["#childScope/0"], $scope.x)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$x($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
