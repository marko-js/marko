// template.marko
const $for_content__role__OR__value = /*@__PURE__*/ _or(4, ($scope) => {
	_attr_input_checkedValue_default($scope, "a", $scope._.d, $scope.d);
	_attr_input_checkedValue_default($scope, "b", $scope._.d, $scope.d);
});
const $for_content__role = /*@__PURE__*/ _for_closure(0, $for_content__role__OR__value, 5);
const $for_content__setup = $for_content__role;
const $for_content__$params = /* @__PURE__ */ _const(3, $for_content__role__OR__value);
const $role = /*@__PURE__*/ _let(3, $for_content__role);
const $for = /*@__PURE__*/ _for_of_unkeyed(0, "<input type=radio name=untouched><input type=radio name=picked>", " b ", $for_content__setup, $for_content__$params);
const $roles = /*@__PURE__*/ _let(4, ($scope) => $for($scope, [$scope.e]));
const $setup__script = _script("a0", ($scope) => {
	_on($scope.b, "click", function() {
		$role($scope, "user");
	});
	_on($scope.c, "click", function() {
		$roles($scope, [...$scope.e, "owner"]);
		$role($scope, "owner");
	});
});
