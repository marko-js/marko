// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__fmt__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#3", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope["#text/0"], $scope.fmt(_debug_global_read($scope.$global, "brand")))), "brand");
const $if_content__fmt = /*@__PURE__*/ _const("fmt", $if_content__fmt__$global_brand);
const $if_content__unit = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__fmt($scope, $fmt($scope)));
const $if_content__setup = $if_content__unit;
const $if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $unit = /*@__PURE__*/ _const("unit");
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$unit($scope, ["k", "m"].join(""));
	$setup__script($scope);
}
const $fmt = /*@__PURE__*/ _register("__tests__/template.marko/fn/$fmt#0", ($scope) => (b) => b + $scope._.unit);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
