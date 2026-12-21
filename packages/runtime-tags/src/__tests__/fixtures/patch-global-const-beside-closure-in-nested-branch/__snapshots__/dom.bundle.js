// template.marko
const $if_content2__name__OR__unit = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.b + $scope._.c));
const $if_content2__name = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, $if_content2__name__OR__unit));
const $if_content2__setup = ($scope) => {
	$if_content2__name._($scope);
	$if_content2__unit._($scope);
};
const $if_content2__unit = /*@__PURE__*/ _if_closure(0, 0, $if_content2__name__OR__unit);
const $if_content__name = /*@__PURE__*/ _const(1, $if_content2__name);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__name($scope, $scope.$.brand), "brand");
const $if_content__if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content2__setup);
const $if_content__unit = /*@__PURE__*/ _const(2, ($scope) => $if_content__if($scope, $scope.c ? 0 : 1));
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, ["k", "m"].join(""));
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
