// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $for_content__unit = /*@__PURE__*/ _closure_get("unit/2", ($scope) => _text($scope["#text/0"], $scope._._.unit), ($scope) => $scope._._);
const $for_content__setup = $for_content__unit;
const $if_content2__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<em> </em>", "D ", $for_content__setup);
const $if_content2__setup = ($scope) => $if_content2__for($scope, [[1, 2]]);
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $if_content__setup__$global_flag = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_flag#2", ($scope) => $if_content__if($scope, $scope.$global.flag ? 0 : 1), "flag");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__setup__$global_flag($scope);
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
