// template.marko
const $input_active__OR__open = /*@__PURE__*/ _or(5, ($scope) => _attr_class_items($scope.a, {
	open: $scope.e,
	active: $scope.d
}), "a1");
const $open = /*@__PURE__*/ _fill_let("a2", 4, $input_active__OR__open);
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.e);
}));
