// template.marko
const $for_content__unit = /*@__PURE__*/ _for_closure(0, /* @__PURE__ */ _fill_global("a0", ($scope) => _text($scope.a, $scope.$.brand + $scope._.b), 1, "brand"), "a4", 2);
const $for_content__setup = $for_content__unit;
const $if_content__unit = /*@__PURE__*/ _const(1, $for_content__unit);
const $if_content__setup__$global_unit = /*@__PURE__*/ _fill_global("a1", ($scope) => $if_content__unit($scope, $scope.$.unit), "unit");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__for($scope, [[1, 2]]);
	$if_content__setup__$global_unit($scope);
};
const $if = /*@__PURE__*/ _if(0, "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("a3", 2, ($scope) => $if($scope, $scope.c ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));
