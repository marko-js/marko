// tags/fmt-x.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $input_x__OR__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/tags/fmt-x.marko_0_input_x#3_fmt#4_$global_brand#6", ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand")) + $scope.input_x), 6, "brand");
const $input_x__OR__fmt = /*@__PURE__*/ _or(5, $input_x__OR__fmt__$global_brand, "__tests__/tags/fmt-x.marko_0_input_x#3_fmt#4/setup");
const $fmt2 = /*@__PURE__*/ _const("fmt", $input_x__OR__fmt);
function $setup$1($scope) {
	$fmt2($scope, $fmt);
}
const $input_x = /*@__PURE__*/ _const("input_x", $input_x__OR__fmt);
const $input = ($scope, input) => $input_x($scope, input.x);
function $fmt(b) {
	return b + "km";
}
_resumed["__tests__/tags/fmt-x.marko_0/fmt"] = $fmt;
var fmt_x_default = /*@__PURE__*/ _template("__tests__/tags/fmt-x.marko", $template$1, "D l", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<button class=toggle>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}& b`)("D l");
const $x = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_x#2/fill", "x/2", ($scope) => $input_x($scope["#childScope/0"], $scope.x));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$x($scope, 1);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
