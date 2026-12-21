// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $for_content__unit__OR__name = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.name + $scope._.unit));
const $for_content__unit = /*@__PURE__*/ _for_closure("#text/0", $for_content__unit__OR__name, 3);
const $for_content__setup = ($scope) => {
	$for_content__unit._($scope);
	$for_content__name._($scope);
};
const $for_content__name = /*@__PURE__*/ _register("__tests__/template.marko/setup/name#3", /*@__PURE__*/ _for_closure("#text/0", $for_content__unit__OR__name, 4));
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<em> </em>", "D ", $for_content__setup);
const $if_content__name = /*@__PURE__*/ _const("name", $for_content__name);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", ($scope) => $if_content__name($scope, $scope.$global.brand), "brand");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__$global_brand($scope);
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
