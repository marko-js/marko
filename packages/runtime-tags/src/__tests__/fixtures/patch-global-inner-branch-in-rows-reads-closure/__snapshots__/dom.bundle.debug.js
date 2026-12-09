// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $if_content3__unit = /*@__PURE__*/ _closure_get("unit/2", ($scope) => _text($scope["#text/0"], $scope._._._.unit), ($scope) => $scope._._._);
const $if_content3__setup = $if_content3__unit;
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content3__setup);
const $for_content__setup__$global_inner = /*@__PURE__*/ _fill_global("__tests__/template.marko_3_$global_inner#0:12", ($scope) => $for_content__if($scope, $scope.$global.inner ? 0 : 1), "inner");
const $for_content__setup = $for_content__setup__$global_inner;
const $if_content2__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup);
const $if_content2__setup = ($scope) => $if_content2__for($scope, [[1, 2]]);
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $if_content__setup__$global_outer = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_$global_outer#0:7", ($scope) => $if_content__if($scope, $scope.$global.outer ? 0 : 1), "outer");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__setup__$global_outer($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#2/fill", "open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);
