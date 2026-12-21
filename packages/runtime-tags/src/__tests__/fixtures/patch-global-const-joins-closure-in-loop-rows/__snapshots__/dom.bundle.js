// template.marko
const $for_content__unit__OR__name = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.c + $scope._.b));
const $for_content__unit = /*@__PURE__*/ _for_closure(0, $for_content__unit__OR__name, 3);
const $for_content__setup = ($scope) => {
	$for_content__unit._($scope);
	$for_content__name._($scope);
};
const $for_content__name = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _for_closure(0, $for_content__unit__OR__name, 4));
const $if_content__unit = /*@__PURE__*/ _const(1);
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $if_content__name = /*@__PURE__*/ _const(2, $for_content__name);
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__name($scope, $scope.$.brand), "brand");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
