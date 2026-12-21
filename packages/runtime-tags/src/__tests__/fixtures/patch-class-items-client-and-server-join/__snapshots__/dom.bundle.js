// template.marko
const $input_active__OR__open = /*@__PURE__*/ _or_setup("a2", 5, ($scope) => _attr_class_items($scope.a, {
	open: $scope.e,
	active: $scope.d
}));
const $open = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(4, $input_active__OR__open));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.e);
}));
