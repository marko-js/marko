// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content__name__OR__unit = /*@__PURE__*/ _or(3, ($scope) => _text($scope["#text/0"], $scope.name + $scope.unit));
const $if_content__name = /*@__PURE__*/ _const("name", $if_content__name__OR__unit);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", ($scope) => $if_content__name($scope, $scope.$global.brand), "brand");
const $if_content__unit = /*@__PURE__*/ _const("unit", $if_content__name__OR__unit);
const $if_content__setup__$global_unit = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_unit#3", ($scope) => $if_content__unit($scope, $scope.$global.unit), "unit");
const $if_content__setup = ($scope) => {
	$if_content__setup__$global_brand($scope);
	$if_content__setup__$global_unit($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
