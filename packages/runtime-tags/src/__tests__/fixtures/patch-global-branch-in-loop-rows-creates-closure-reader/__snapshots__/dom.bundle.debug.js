// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $else_content__unit = /*@__PURE__*/ _closure_get("unit/2", ($scope) => _text($scope["#text/0"], "other " + $scope._._.unit), ($scope) => $scope._._);
const $else_content__setup = $else_content__unit;
const $if_content2__unit = /*@__PURE__*/ _closure_get("unit/2", ($scope) => _text($scope["#text/0"], "q" + $scope._._.unit), ($scope) => $scope._._);
const $if_content2__setup = $if_content2__unit;
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content2__setup, "<em> </em>", "D ", $else_content__setup);
const $for_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", ($scope) => $for_content__if($scope, $scope.$global.brand === "q" ? 0 : 1), "brand");
const $for_content__setup = $for_content__setup__$global_brand;
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
