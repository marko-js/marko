// template.marko
const $template = "<button class=toggle> </button><!><!>";
const $walks = " D l%c";
const $for_content__fmt__$global_brand = /*@__PURE__*/ _fill_global_for("__tests__/template.marko/global/$global_brand#4", "#text/2", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], $scope._.fmt(_debug_global_read($scope.$global, "brand")))), "brand");
const $for_content__fmt = /*@__PURE__*/ _for_closure("#text/2", $for_content__fmt__$global_brand, 6);
const $for_content__setup = $for_content__fmt;
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/3", ($scope) => _text($scope["#text/1"], $scope.n)));
const $fmt2 = /*@__PURE__*/ _const("fmt");
const $unit = /*@__PURE__*/ _const("unit", ($scope) => $fmt2($scope, $fmt($scope)));
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/2", "<em> </em>", "D ", $for_content__setup);
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$unit($scope, "km");
	$for($scope, [[1, 2]]);
	$setup__script($scope);
}
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
