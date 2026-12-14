// template.marko
const $if_content__name__OR__unit = /*@__PURE__*/ _or(3, ($scope) => _text($scope.a, $scope.b + $scope.c));
const $if_content__name = /*@__PURE__*/ _const(1, $if_content__name__OR__unit);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a0", ($scope) => $if_content__name($scope, $scope.$.brand), "brand");
const $if_content__unit = /*@__PURE__*/ _const(2, $if_content__name__OR__unit);
const $if_content__setup__$global_unit = /*@__PURE__*/ _fill_global("a1", ($scope) => $if_content__unit($scope, $scope.$.unit), "unit");
const $if_content__setup = ($scope) => {
	$if_content__setup__$global_brand($scope);
	$if_content__setup__$global_unit($scope);
};
const $if = /*@__PURE__*/ _if(0, "<em> </em>", "D ", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a3", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
