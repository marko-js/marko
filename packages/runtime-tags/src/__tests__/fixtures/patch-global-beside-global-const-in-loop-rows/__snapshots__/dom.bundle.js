// template.marko
const $for_content__unit = /*@__PURE__*/ _register("a4", /*@__PURE__*/ _for_closure(0, /* @__PURE__ */ _fill_global("a3", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope.a, $scope.$.brand + $scope._.b)), "brand"), 2));
const $for_content__setup = $for_content__unit;
const $if_content__unit = /*@__PURE__*/ _const(1, $for_content__unit);
const $if_content__setup__$global_unit = /*@__PURE__*/ _fill_global("a2", ($scope) => $if_content__unit($scope, $scope.$.unit), "unit");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__$global_unit($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
