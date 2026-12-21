// template.marko
const $template = "<em> </em><button class=toggle>+</button>";
const $walks = "D l b";
const $x__OR__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", /*@__PURE__*/ _global_or(5, ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand")) + $scope.x)), "brand");
const $x__OR__fmt = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/x+fmt#4", 4, $x__OR__fmt__$global_brand);
const $x = /*@__PURE__*/ _fill("__tests__/template.marko/fill/x#3", /*@__PURE__*/ _fill_let("x/2", $x__OR__fmt));
const $fmt2 = /*@__PURE__*/ _const("fmt", $x__OR__fmt);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, +$scope.x + 1);
}));
function $setup($scope) {
	$x($scope, 1);
	$fmt2($scope, $fmt);
	$setup__script($scope);
}
function $fmt(b) {
	return b + "km";
}
_resumed["__tests__/template.marko/fn/$fmt#0"] = $fmt;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
